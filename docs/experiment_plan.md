# Experiment Plan

## 1. 실험 가설
마감일 입력 유도 문구를 보여주면 마감일 입력률이 증가한다.

## 2. 실험군과 대조군
- Control: 과제명 입력창만 표시
- Variant: 과제명 아래 마감일 입력 유도 문구 표시

## 3. 주요 지표
Due Date Input Rate

## 4. 성공 기준
Variant가 Control 대비 15% 이상 높다.

## 5. 데이터 수집
task_created 이벤트에 due_date_present: boolean 속성을 추가한다.
