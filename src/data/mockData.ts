import type {
  AgentRun,
  GeneratedCodeFile,
  IntermediateRepresentation,
  KnowledgeDocument,
  LegacyArtifact,
  ReviewItem,
  SemanticMapping,
  TreeNode,
  ValidationFinding,
} from '../types/domain';

export const kpis = [
  { label: 'Programs Migrated', value: '42', delta: '+6 this week' },
  { label: 'Spring Boot Services Generated', value: '118', delta: '99.1% compile success' },
  { label: 'JPA Entities Mapped', value: '286', delta: '12 pending review' },
  { label: 'RESTful APIs Published', value: '167', delta: '4 risk flags open' },
];

export const legacyArtifacts: LegacyArtifact[] = [
  {
    id: 'art-1',
    type: 'COBOL',
    name: 'CUSTINQ.cbl',
    system: 'RetailCore',
    content: `IDENTIFICATION DIVISION.\nPROGRAM-ID. CUSTINQ.\nPROCEDURE DIVISION.\nREAD CUSTOMER-MASTER INVALID KEY MOVE '404' TO RESP-CODE\nEND-READ.\nEXEC CICS SYNCPOINT END-EXEC.`,
    metadata: { lines: 512, transactions: 1, calls: 4 },
    relatedArtifacts: ['art-2', 'art-4'],
  },
  {
    id: 'art-2',
    type: 'COPYBOOK',
    name: 'CUSTREC.cpy',
    system: 'RetailCore',
    content: `01 CUSTOMER-REC.\n   05 CUST-ID PIC X(10).\n   05 STATUS-CODE PIC X(02).`,
    metadata: { fields: 48, enumsDetected: 5 },
    relatedArtifacts: ['art-1'],
  },
  {
    id: 'art-3',
    type: 'JCL',
    name: 'CUSTBATCH.jcl',
    system: 'RetailCore',
    content: `//STEP01 EXEC PGM=CUSTINQ\n//SYSIN DD *\nRUN MODE=BATCH\n/*`,
    metadata: { steps: 3, datasets: 6 },
    relatedArtifacts: ['art-1'],
  },
  {
    id: 'art-4',
    type: 'DB2',
    name: 'CUSTOMER_TABLE.ddl',
    system: 'RetailCore',
    content: 'CREATE TABLE CUSTOMER (CUST_ID CHAR(10) PRIMARY KEY, STATUS CHAR(2));',
    metadata: { tables: 1, indexes: 2 },
    relatedArtifacts: ['art-1'],
  },
  {
    id: 'art-5',
    type: 'BMS',
    name: 'CUSTSCRN.bms',
    system: 'RetailCore',
    content: 'DFHMSD TYPE=MAP,MODE=INOUT\nDFHMDF POS=(2,2),LENGTH=10,ATTRB=(UNPROT)',
    metadata: { maps: 2, fields: 14 },
    relatedArtifacts: ['art-6'],
  },
  {
    id: 'art-6',
    type: 'CICS',
    name: 'TXN-CINQ.def',
    system: 'RetailCore',
    content: 'TRANSACTION(CINQ) PROGRAM(CUSTINQ) TASKDATALOC(ANY)',
    metadata: { commareaLength: 256, txnId: 'CINQ' },
    relatedArtifacts: ['art-1', 'art-5'],
  },
];

export const knowledgeDocs: KnowledgeDocument[] = [
  {
    id: 'k1',
    category: 'Spring Boot Template',
    title: 'Layered Spring Boot + JPA service blueprint',
    relevance: 0.96,
    tags: ['spring-boot', 'jpa', 'rest', 'ddd'],
    excerpt: 'Controllers delegate to application services; transactional boundaries at application layer.',
    groundedAgent: 'API Designer Agent',
  },
  {
    id: 'k2',
    category: 'Migration Rule',
    title: 'COBOL READ to repository semantics',
    relevance: 0.94,
    tags: ['vsam', 'repository-query', 'semantic-mapping'],
    excerpt: 'VSAM READ maps to Spring Data repository method with Optional semantics.',
    groundedAgent: 'Persistence Agent',
  },
  {
    id: 'k3',
    category: 'Transaction Strategy',
    title: 'SYNCPOINT mapping to @Transactional',
    relevance: 0.92,
    tags: ['syncpoint', 'transaction', 'application-layer'],
    excerpt: 'CICS SYNCPOINT becomes Spring application service transaction boundary.',
    groundedAgent: 'Domain Modeler Agent',
  },
];

export const irData: IntermediateRepresentation = {
  programIR: {
    programName: 'CUSTINQ',
    entryPoint: 'CINQ',
    transactionType: 'CICS Online Inquiry',
    calledPrograms: ['CUSAUTH', 'CUSFMT'],
    dependencies: ['VSAM:CUSTOMER-MASTER', 'DB2:CUSTOMER'],
    commitPoints: ['EXEC CICS SYNCPOINT'],
  },
  dataIR: {
    records: [{ name: 'CUSTOMER-REC', fields: ['CUST-ID', 'STATUS-CODE', 'SEGMENT-CODE'] }],
    typeMappings: { 'PIC X(10)': 'String', 'PIC 9(9)V99': 'BigDecimal' },
    enums: [{ field: 'STATUS-CODE', values: ['00:ACTIVE', '50:SUSPENDED', '90:CLOSED'] }],
  },
  logicIR: {
    steps: [
      'Validate request key',
      'Read CUSTOMER-MASTER by key',
      'Interpret STATUS-CODE business rules',
      'Build COMMAREA response',
      'Sync transaction',
    ],
    branching: ['INVALID KEY -> 404 response', 'STATUS=90 -> restriction rule path'],
  },
  sourceTrace: [
    { sourceRef: 'CUSTINQ.cbl:120-145', targetRef: 'CustomerRepository.findById', confidence: 0.97 },
    { sourceRef: 'CUSTINQ.cbl:201-208', targetRef: 'CustomerApplicationService.getCustomer', confidence: 0.95 },
  ],
};

export const agentRuns: AgentRun[] = [
  {
    id: 'a1',
    agent: 'Inventory Agent',
    purpose: 'Catalog COBOL, Copybook, JCL, VSAM, DB2, CICS artifacts.',
    inputSummary: 'Legacy repository scan',
    processing: 'Classified assets and relationships for semantic migration planning.',
    outputSummary: '6 artifacts and 9 relationships discovered.',
    status: 'completed',
    warnings: [],
    retrievedKnowledge: ['Inventory checklist v3'],
    logs: ['Scan complete', 'Dependencies inferred'],
  },
  {
    id: 'a2',
    agent: 'COBOL Parser Agent',
    purpose: 'Construct syntax + semantic parse tree for business meaning extraction.',
    inputSummary: 'CUSTINQ.cbl + CUSTREC.cpy',
    processing: 'DeepSeek semantic pass with parser hints and copybook flattening.',
    outputSummary: 'Program IR draft generated.',
    status: 'completed',
    warnings: ['Ambiguous PERFORM THRU span'],
    retrievedKnowledge: ['COBOL parsing standards', 'Error code glossary'],
    logs: ['Semantic parser confidence: 0.93'],
  },
  {
    id: 'a3',
    agent: 'Reviewer / Fixer Agent',
    purpose: 'Validate generated Spring Boot + JPA + RESTful API output and recommend fixes.',
    inputSummary: 'Generated code + diff report',
    processing: 'Reviewed unresolved assumptions and entity mapping gaps.',
    outputSummary: '2 fix recommendations and 1 manual review checkpoint.',
    status: 'needs_review',
    warnings: ['Nullability mismatch on STATUS-CODE'],
    retrievedKnowledge: ['JPA nullability policy'],
    logs: ['Checkpoint raised for data retention rule'],
  },
];

export const semanticMappings: SemanticMapping[] = [
  {
    legacyConstruct: 'READ CUSTOMER-MASTER',
    businessMeaning: 'Retrieve customer aggregate for inquiry use case',
    springBootTarget: 'CustomerRepository.findById in Infrastructure layer',
    layer: 'Infrastructure',
  },
  {
    legacyConstruct: 'CICS COMMAREA',
    businessMeaning: 'Transaction request/response contract',
    springBootTarget: 'CustomerRequest / CustomerResponse DTO in API layer',
    layer: 'API',
  },
  {
    legacyConstruct: 'SYNCPOINT',
    businessMeaning: 'Commit transactional unit of work',
    springBootTarget: '@Transactional boundary in CustomerApplicationService',
    layer: 'Application',
  },
  {
    legacyConstruct: 'STATUS-CODE 90',
    businessMeaning: 'Closed customer; disallow fulfillment paths',
    springBootTarget: 'Domain rule in CustomerDomainService + Status enum',
    layer: 'Domain',
  },
];

export const outputTree: TreeNode[] = [
  {
    name: 'src/main/java/com/acme/customer',
    type: 'folder',
    children: [
      { name: 'api/controller/CustomerController.java', type: 'file' },
      { name: 'api/dto/CustomerRequest.java', type: 'file' },
      { name: 'api/dto/CustomerResponse.java', type: 'file' },
      { name: 'application/CustomerApplicationService.java', type: 'file' },
      { name: 'domain/CustomerDomainService.java', type: 'file' },
      { name: 'domain/entity/Customer.java', type: 'file' },
      { name: 'infrastructure/repository/CustomerRepository.java', type: 'file' },
      { name: 'api/exception/GlobalExceptionHandler.java', type: 'file' },
    ],
  },
  { name: 'src/test/java/com/acme/customer/CustomerControllerIT.java', type: 'file' },
  { name: 'migration/program-ir.json', type: 'file' },
  { name: 'migration/migration-report.json', type: 'file' },
  { name: 'migration/audit-report.json', type: 'file' },
];

export const generatedCodeFiles: GeneratedCodeFile[] = [
  {
    path: 'api/controller/CustomerController.java',
    language: 'java',
    sourceTraceRefs: ['CUSTINQ.cbl:120-145'],
    content: `@RestController\n@RequestMapping("/api/customers")\n@RequiredArgsConstructor\npublic class CustomerController {\n  private final CustomerApplicationService applicationService;\n\n  @GetMapping("/{customerId}")\n  public ResponseEntity<CustomerResponse> getCustomer(@PathVariable String customerId) {\n    return ResponseEntity.ok(applicationService.getCustomer(customerId));\n  }\n}`,
  },
  {
    path: 'application/CustomerApplicationService.java',
    language: 'java',
    sourceTraceRefs: ['CUSTINQ.cbl:201-208'],
    content: `@Service\n@RequiredArgsConstructor\npublic class CustomerApplicationService {\n  private final CustomerRepository customerRepository;\n  private final CustomerDomainService domainService;\n\n  @Transactional\n  public CustomerResponse getCustomer(String customerId) {\n    Customer customer = customerRepository.findById(customerId)\n      .orElseThrow(() -> new CustomerNotFoundException(customerId));\n    domainService.assertInquiryAllowed(customer);\n    return CustomerResponse.from(customer);\n  }\n}`,
  },
  {
    path: 'migration/migration-report.json',
    language: 'json',
    sourceTraceRefs: ['pipeline'],
    content: JSON.stringify({ target: 'Spring Boot + JPA + RESTful API', confidence: 0.94, openRisks: 2 }, null, 2),
  },
];

export const validationFindings: ValidationFinding[] = [
  {
    id: 'v1',
    type: 'diff',
    severity: 'medium',
    title: 'Field behavior mismatch: STATUS-CODE mapping',
    detail: 'COBOL allows blank STATUS-CODE; generated enum currently disallows null/blank.',
    confidence: 0.83,
  },
  {
    id: 'v2',
    type: 'risk',
    severity: 'high',
    title: 'Potential transaction boundary mismatch',
    detail: 'Nested sync points may require compensating transaction policy.',
    confidence: 0.71,
  },
  {
    id: 'v3',
    type: 'reviewer',
    severity: 'low',
    title: 'Manual checkpoint required for audit retention',
    detail: 'Retention rule for closed customers requires legal sign-off.',
    confidence: 0.98,
  },
];

export const reviewQueue: ReviewItem[] = [
  {
    id: 'r1',
    title: 'Approve STATUS-CODE nullable handling in JPA entity',
    owner: 'Data Architect',
    status: 'pending',
    comment: 'Recommend Optional<String> with migration default policy.',
  },
  {
    id: 'r2',
    title: 'Confirm REST endpoint behavior for BMS screen fallback',
    owner: 'API Lead',
    status: 'approved',
    comment: 'Fallback endpoint /api/customers/{id}/screen-state approved.',
    overrideNote: 'Legacy terminal pagination omitted intentionally.',
  },
];
