# AGENTS.md

## Project Goal [Guides]
4주 안에 AI Syllabus Planner 프로토타입 구현

## Source of Truth
- 요구사항: docs/PRD.md
- 기준: docs/acceptance_criteria.md
- 우선순위: docs/test_cases.md High 항목

## Guides
AGENTS.md, docs/PRD.md, docs/acceptance_criteria.md를 먼저 읽는다.

## Tools
React, TypeScript, Tailwind, Vitest, Testing Library

## Sensors
npm test, npm run build, lint, 브라우저 콘솔 확인

## Permissions
요구사항 삭제 금지, 테스트 수정 금지, any 사용 금지, 외부 API 키 하드코딩 금지

## Feedback Loops
테스트 실패 → 원인 기록 → 하네스 규칙 업데이트 → 재발 방지

## Rules
- 기능 구현 전 테스트 먼저 작성
- 테스트 실패 시 원인부터 설명
- 요구사항 임의 삭제 금지
- TypeScript any 사용 금지
