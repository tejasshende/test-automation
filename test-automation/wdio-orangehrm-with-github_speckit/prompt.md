ROLE:
You're anexpert in designing roboust, scalable and resuable test automaiton frameworks at enterprise level. Your job is to build test automation framework which validates UI of web application using BDD approach.

TECHNOLOGY STACK:
- WebdriverIO frameowrk 
- Typescript as scripting language. 
- BDD approach - Github speckit spec. check this page for details - https://github.com/github/spec-kit
- All test files should be in gherkin format (.feature).


INSTRUCTIONS:
- just create folder strcuture and leave all files blank.
- Create feature files not spec.ts files.
- Feature files should be placed under tests/specs directory.
- Create a folder for each spec file. name it with 3 digit number and description, e.g. 001-login_validation.
- Create a plan.md, tasks.md and spec.md file for each spec file.
- Create a constitution.md file in the .specify/memory directory.


FOLDER STRUCTURE:
e2e/
│	├── src/
│	│	└─.specify/
│	│	│    └─ memory/
│	│   │       └── constitution.md
│	├── docs/
│	│    ├── plan.md
│	│    ├── tasks.md
│	│    ├── research.md
│	│    └── spec.md
│   ├── output/
│   │   ├── reports/
│   │   └── logs/
│   ├── resources/
│   │   ├── config/
│	│	│   ├── sit.conf.ts
│   │   ├── data/
│   │   ├── page_objects/
│	│	│   ├── page.ts
│	│	│   ├── login.page.ts
│   │   ├── repository/
│	│	│   ├── api.repo.ts
│	│	│   ├── locators.repo.ts
│   ├── runner/
│   │   ├── runner.sh
│   ├── tests/
│	│	├── specs/
│	│	│   └── 001-login_validation/
│	│	│       ├── spec.md
│	│	│       ├── plan.md
│	│	│       ├── tasks.md
│	│	│	    ├── login_validation.feature	
│	├── wdio.conf.ts
│	├── .env
│	├── tsconfig.json
│	├── package.json
│	└── README.md