-- 테이블·컬럼 이름은 예시입니다.

-- 기능 개발로 비용신청 테이블에 컬럼 하나를 추가
ALTER TABLE EXPENSE_REQ ADD REQ_CHANNEL VARCHAR2(10) DEFAULT 'WEB' NOT NULL;

-- 자동신청 프로시저: 컬럼 이름 없이 모든 컬럼에 순서대로 값을 넣는 방식
INSERT INTO EXPENSE_REQ
VALUES (v_req_no, v_card_no, v_appr_dt, v_amt, 'AUTO');
-- → 테이블 컬럼은 6개로 늘었는데 넣는 값은 5개라 실패. 배치가 매일 여기서 멈춤

-- 컬럼 이름을 적어 두는 방식이었다면 영향을 받지 않음
INSERT INTO EXPENSE_REQ (REQ_NO, CARD_NO, APPR_DT, AMT, STATUS)
VALUES (v_req_no, v_card_no, v_appr_dt, v_amt, 'AUTO');
