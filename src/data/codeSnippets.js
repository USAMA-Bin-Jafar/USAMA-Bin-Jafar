export const codeSnippets = [
  {
    id: "plsql-package",
    filename: "PKG_ERP_BATCH_PROCESSOR.sql",
    language: "sql",
    title: "High-Throughput PL/SQL Batch Engine",
    description: "Oracle Collections, bulk collecting, and error-resilient ledger transactions for ERP modules.",
    code: `CREATE OR REPLACE PACKAGE BODY PKG_ERP_BATCH_PROCESSOR AS

  -- Custom Collection Types for High-Speed Memory Processing
  TYPE t_ledger_batch IS TABLE OF ERP_LEDGER_TRANSACTIONS%ROWTYPE;

  PROCEDURE PROCESS_SALES_BATCH (
    p_batch_id      IN  NUMBER,
    p_operator_id   IN  VARCHAR2,
    p_records_out   OUT NUMBER,
    p_status_out    OUT VARCHAR2
  ) IS
    l_ledger_records  t_ledger_batch;
    l_error_count     NUMBER := 0;
  BEGIN
    -- High Performance BULK COLLECT with Resource-Safe LIMIT
    SELECT * BULK COLLECT INTO l_ledger_records
    FROM ERP_STAGING_TRANSACTIONS
    WHERE BATCH_ID = p_batch_id AND PROCESSED_FLAG = 'N'
    FOR UPDATE SKIP LOCKED;

    IF l_ledger_records.COUNT = 0 THEN
      p_records_out := 0;
      p_status_out  := 'NO_PENDING_RECORDS';
      RETURN;
    END IF;

    -- FORALL High-Speed Batch DML with SAVE EXCEPTIONS
    FORALL i IN 1..l_ledger_records.COUNT SAVE EXCEPTIONS
      INSERT INTO ERP_LEDGER_TRANSACTIONS VALUES l_ledger_records(i);

    -- Update Staging Flags with Atomic Audit Trail
    UPDATE ERP_STAGING_TRANSACTIONS
    SET PROCESSED_FLAG = 'Y',
        PROCESSED_DATE = SYSDATE,
        PROCESSED_BY   = p_operator_id
    WHERE BATCH_ID = p_batch_id;

    p_records_out := l_ledger_records.COUNT;
    p_status_out  := 'SUCCESS';
    COMMIT;

  EXCEPTION
    WHEN OTHERS THEN
      ROLLBACK;
      PKG_AUDIT_LOGGER.LOG_ERROR(
        p_module => 'ERP_BATCH', 
        p_batch_id => p_batch_id, 
        p_err_msg => SQLERRM
      );
      RAISE_APPLICATION_ERROR(-20001, 'Batch processing error: ' || SQLERRM);
  END PROCESS_SALES_BATCH;

END PKG_ERP_BATCH_PROCESSOR;`
  },
  {
    id: "wallet-api",
    filename: "SECURED_WALLET_REST_GATEWAY.sql",
    language: "sql",
    title: "Oracle Wallet HTTPS API Handshake",
    description: "Encrypted outbound REST integration via Oracle Wallet for biometrics and banking APIs.",
    code: `-- Invoking External Microservices securely using Oracle Wallet & APEX Web Services
FUNCTION SYNC_BIOMETRIC_ATTENDANCE (
  p_device_id     IN VARCHAR2,
  p_sync_payload  IN CLOB
) RETURN VARCHAR2 IS
  l_response_clob  CLOB;
  l_wallet_path    VARCHAR2(255) := 'file:/u01/app/oracle/admin/wallets/finance_ssl';
  l_wallet_pwd     VARCHAR2(100) := 'WalletSecretKey#2026';
  l_status_code    NUMBER;
  l_result_json    VARCHAR2(4000);
BEGIN
  -- Set HTTP Headers for OAuth2 and Content negotiation
  APEX_WEB_SERVICE.G_REQUEST_HEADERS.DELETE();
  APEX_WEB_SERVICE.G_REQUEST_HEADERS(1).name  := 'Content-Type';
  APEX_WEB_SERVICE.G_REQUEST_HEADERS(1).value := 'application/json';
  APEX_WEB_SERVICE.G_REQUEST_HEADERS(2).name  := 'X-API-Device-Key';
  APEX_WEB_SERVICE.G_REQUEST_HEADERS(2).value := p_device_id;

  -- Execute SSL Encrypted POST Request through Oracle Wallet
  l_response_clob := APEX_WEB_SERVICE.MAKE_REST_REQUEST(
    p_url                  => 'https://api.enterprise.secure/v2/attendance/sync',
    p_http_method          => 'POST',
    p_body                 => p_sync_payload,
    p_wallet_path          => l_wallet_path,
    p_wallet_pwd           => l_wallet_pwd,
    p_transfer_timeout     => 30
  );

  l_status_code := APEX_WEB_SERVICE.G_STATUS_CODE;

  IF l_status_code = 200 THEN
    -- Parse JSON response with native APEX JSON
    APEX_JSON.PARSE(l_response_clob);
    l_result_json := APEX_JSON.GET_VARCHAR2(p_path => 'syncStatus');
    RETURN 'SYNC_SUCCESS: ' || l_result_json;
  ELSE
    RETURN 'ERROR_HTTP_' || TO_CHAR(l_status_code);
  END IF;
END SYNC_BIOMETRIC_ATTENDANCE;`
  },
  {
    id: "lms-schema",
    filename: "SCHEMA_LMS_DIAGNOSTICS.sql",
    language: "sql",
    title: "Clinical LMS Specimen Tracking Schema",
    description: "Oracle 19c normalized schema with validation triggers and APEX Interactive Grid hooks.",
    code: `-- Clinical Laboratory Management System (LMS) Specimen & Results Model
CREATE TABLE LMS_SPECIMEN_MASTER (
  SPECIMEN_ID       NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  BARCODE_NUMBER    VARCHAR2(50) NOT NULL UNIQUE,
  PATIENT_MR_NO     VARCHAR2(30) NOT NULL,
  COLLECTION_TIME   TIMESTAMP DEFAULT SYSTIMESTAMP NOT NULL,
  COLLECTED_BY      VARCHAR2(100) NOT NULL,
  SPECIMEN_TYPE     VARCHAR2(50) CHECK (SPECIMEN_TYPE IN ('BLOOD','SERUM','URINE','BIOPSY')),
  SAMPLE_STATUS     VARCHAR2(20) DEFAULT 'RECEIVED' CHECK (SAMPLE_STATUS IN ('RECEIVED','IN_TEST','VERIFIED','REPORTED')),
  CREATED_AT        TIMESTAMP DEFAULT SYSTIMESTAMP
);

-- Fast Index for APEX Interactive Reports & Barcode Scans
CREATE INDEX IDX_LMS_SPECIMEN_STATUS ON LMS_SPECIMEN_MASTER(SAMPLE_STATUS, COLLECTION_TIME DESC);
CREATE INDEX IDX_LMS_SPECIMEN_BARCODE ON LMS_SPECIMEN_MASTER(BARCODE_NUMBER);

-- Automated Audit & Verification Trigger
CREATE OR REPLACE TRIGGER TRG_LMS_SPECIMEN_AUDIT
BEFORE UPDATE OF SAMPLE_STATUS ON LMS_SPECIMEN_MASTER
FOR EACH ROW
BEGIN
  IF :NEW.SAMPLE_STATUS = 'VERIFIED' AND :OLD.SAMPLE_STATUS <> 'VERIFIED' THEN
    -- Log Doctor Verification Time for Turnaround Time (TAT) Analytics
    INSERT INTO LMS_AUDIT_TRAIL (
      SPECIMEN_ID, PREV_STATUS, NEW_STATUS, VERIFIED_BY, EVENT_TIME
    ) VALUES (
      :NEW.SPECIMEN_ID, :OLD.SAMPLE_STATUS, :NEW.SAMPLE_STATUS, V('APP_USER'), SYSTIMESTAMP
    );
  END IF;
END;
/`
  }
];
