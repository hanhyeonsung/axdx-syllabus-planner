# Event Taxonomy

| event_name | trigger | properties | example payload | related KPI |
|---|---|---|---|---|
| task_created | 사용자가 과제를 등록함 | task_id, due_date, created_at | `{ "eventName": "task_created", "userId": "user-1", "properties": { "taskId": "task-1", "dueDate": "2026-05-10", "createdAt": "2026-05-01T00:00:00Z" }, "timestamp": "2026-05-01T00:00:00Z" }` | 과제 등록 수, Due Date Input Rate |
| task_completed | 사용자가 과제를 완료 처리함 | task_id, completed_at | `{ "eventName": "task_completed", "userId": "user-1", "properties": { "taskId": "task-1", "completedAt": "2026-05-02T00:00:00Z" }, "timestamp": "2026-05-02T00:00:00Z" }` | 과제 완료율 |
| task_overdue_viewed | 사용자가 지연 과제를 확인함 | overdue_count | `{ "eventName": "task_overdue_viewed", "userId": "user-1", "properties": { "overdueCount": 2 }, "timestamp": "2026-05-11T00:00:00Z" }` | 지연 과제 인지율 |
| task_candidate_created | AI 또는 규칙 기반으로 과제 후보가 생성됨 | candidate_count | `{ "eventName": "task_candidate_created", "userId": "user-1", "properties": { "candidateCount": 3 }, "timestamp": "2026-05-01T00:00:00Z" }` | 일정 추출 성공률 |
| task_candidate_confirmed | 사용자가 과제 후보를 저장함 | candidate_id, task_id, edited | `{ "eventName": "task_candidate_confirmed", "userId": "user-1", "properties": { "candidateId": "candidate-1", "taskId": "task-1", "edited": false }, "timestamp": "2026-05-01T00:03:00Z" }` | 일정 확정률, AI Accuracy |
| app_revisited_d7 | 사용자가 첫 사용 후 7일 이내 다시 접속함 | days_since_first_use | `{ "eventName": "app_revisited_d7", "userId": "user-1", "properties": { "daysSinceFirstUse": 7 }, "timestamp": "2026-05-08T00:00:00Z" }` | D+7 재사용률 |