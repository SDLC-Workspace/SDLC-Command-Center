import { describe, expect, it } from 'vitest';
import { buildApp } from '../app.js';
import { ReadsRepository } from '../modules/reads/repository.js';

describe('Zod response serializer strips unknown / leaked fields', () => {
  it('strips unexpected extra fields returned by repository methods', async () => {
    const fakeRepo = Object.create(ReadsRepository.prototype) as Record<string, unknown>;
    fakeRepo.getProjectStructure = async () => ({
      project: { id: 'p1', code: 'PR-001', name: 'Demo', clientName: 'PepsiCo', status: 'active', secretToken: 'SHOULD_NOT_APPEAR' },
      categories: [
        {
          id: 'c1',
          code: 'CAT1',
          name: 'Corporate',
          progress: 80.6,
          internalCostUsd: 999999,
          modules: [
            {
              id: 'm1',
              code: 'HOME',
              name: 'Homepage',
              progress: 100,
              statusRollup: 'completed',
              currentPhase: 'maintenance',
              alertCount: 0,
              delayed: false,
              atRisk: false,
              secretNote: 'INTERNAL_LEAK',
            },
          ],
        },
      ],
      topLevelLeak: 'NEVER_EXPOSE',
    });

    // Build app with injected test identity and fake repo override on prototype
    const app = await buildApp({
      logger: false,
      verifyJwt: async () => {
        throw new Error('unused');
      },
      testIdentityResolver: async () => ({
        realIdentity: {
          userId: 'u1',
          email: 't@example.com',
          displayName: 'Test',
          isPlatformAdmin: true,
          canSwitchPersona: true,
          allowlistPerson: null,
        },
        effectiveIdentity: {
          userId: 'u1',
          persona: null,
          isPlatformAdmin: true,
          actingAs: false,
          uiMode: 'team',
        },
      }),
    });

    // Monkey-patch repository method on this test instance via prototype spy
    const orig = ReadsRepository.prototype.getProjectStructure;
    ReadsRepository.prototype.getProjectStructure = fakeRepo.getProjectStructure as typeof orig;
    try {
      const res = await app.inject({ method: 'GET', url: '/api/v1/projects/PR-001/structure' });
      expect(res.statusCode).toBe(200);
      const raw = res.body;
      expect(raw).not.toContain('SHOULD_NOT_APPEAR');
      expect(raw).not.toContain('INTERNAL_LEAK');
      expect(raw).not.toContain('NEVER_EXPOSE');
      expect(raw).not.toContain('999999');
      expect(res.json()).toEqual({
        project: { id: 'p1', code: 'PR-001', name: 'Demo', clientName: 'PepsiCo', status: 'active' },
        categories: [
          {
            id: 'c1',
            code: 'CAT1',
            name: 'Corporate',
            progress: 80.6,
            modules: [
              {
                id: 'm1',
                code: 'HOME',
                name: 'Homepage',
                progress: 100,
                statusRollup: 'completed',
                currentPhase: 'maintenance',
                alertCount: 0,
                delayed: false,
                atRisk: false,
              },
            ],
          },
        ],
      });
    } finally {
      ReadsRepository.prototype.getProjectStructure = orig;
      await app.close();
    }
  });
});
