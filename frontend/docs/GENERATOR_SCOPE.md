# Generator scope and limitations

The CLI generates opinionated, domain-aware **starter scaffolds**, not complete production applications.

- Web: creates a minimal Vite-oriented package manifest and architecture/test placeholders. It does not install React/Vite dependencies or generate a finished application.
- Mobile: creates Expo-oriented structure and manual command suggestions. The developer must choose/configure dependencies.
- AI agent: creates an orchestration entry point and threat-model/evaluation placeholders. Provider choice and SDK integration are explicit follow-up work.
- Automation: creates trigger/action boundaries and a safe entry point.
- 3D web: creates scene/asset/test structure and asset register.
- Game: creates engine-neutral design and asset structure.
- Desktop: creates platform/security boundaries without selecting a framework.
- Embedded: creates hardware/safety/test planning structure.
- Data: creates pipeline and data-contract structure.

No generated profile is represented as production-ready. Review the stack, add real implementation, dependencies, secrets management, tests and deployment configuration for the target project.
