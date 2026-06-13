export interface ComplianceFramework {
  id: string
  name: string
  shortName: string
  score: number
  status: 'compliant' | 'partial' | 'non-compliant'
  color: string
  requirements: ComplianceRequirement[]
  nextDeadline: string
}
export interface ComplianceRequirement {
  id: string
  name: string
  status: 'pass' | 'fail' | 'warning'
  description: string
  risk: 'Low' | 'Medium' | 'High' | 'Critical'
}
export const complianceFrameworks: ComplianceFramework[] = [
  { id:'rbi', name:'RBI Digital Lending Guidelines', shortName:'RBI DL', score:82, status:'partial', color:'#3B82F6', nextDeadline:'2025-09-30',
    requirements:[
      {id:'r1',name:'Algorithmic Transparency',status:'pass',description:'Model decisions must be explainable to applicants',risk:'High'},
      {id:'r2',name:'Fair Lending Practices',status:'warning',description:'No discriminatory lending based on protected attributes',risk:'Critical'},
      {id:'r3',name:'Data Localization',status:'pass',description:'Customer data must be stored in India',risk:'High'},
      {id:'r4',name:'Grievance Redressal',status:'pass',description:'Mechanism for challenging AI decisions',risk:'Medium'},
      {id:'r5',name:'Audit Trail',status:'warning',description:'Complete audit logs for all AI decisions',risk:'High'},
    ]},
  { id:'niti', name:'NITI Aayog Responsible AI', shortName:'NITI AI', score:91, status:'compliant', color:'#22C55E', nextDeadline:'2026-02-20',
    requirements:[
      {id:'n1',name:'Inclusive AI Design',status:'pass',description:'AI systems must account for diverse Indian populations',risk:'High'},
      {id:'n2',name:'Privacy by Design',status:'pass',description:'Privacy considerations embedded in AI development',risk:'Medium'},
      {id:'n3',name:'Human Oversight',status:'pass',description:'Human-in-the-loop for critical decisions',risk:'High'},
      {id:'n4',name:'Bias Testing',status:'pass',description:'Regular bias audits mandatory',risk:'Critical'},
      {id:'n5',name:'Documentation',status:'warning',description:'Model cards and datasheets required',risk:'Low'},
    ]},
  { id:'dpdp', name:'DPDP Act 2023', shortName:'DPDP', score:78, status:'partial', color:'#F59E0B', nextDeadline:'2025-07-15',
    requirements:[
      {id:'d1',name:'Data Principal Rights',status:'warning',description:'Users must be able to access and delete their data',risk:'High'},
      {id:'d2',name:'Consent Framework',status:'pass',description:'Explicit consent for data processing',risk:'Critical'},
      {id:'d3',name:'Data Minimization',status:'fail',description:'Collect only necessary data for AI decisions',risk:'Medium'},
      {id:'d4',name:'Cross-border Transfers',status:'warning',description:'Restrictions on international data transfers',risk:'High'},
      {id:'d5',name:'Breach Notification',status:'pass',description:'72-hour breach notification requirement',risk:'Critical'},
    ]},
  { id:'euai', name:'EU AI Act', shortName:'EU AI', score:65, status:'non-compliant', color:'#EF4444', nextDeadline:'2025-08-01',
    requirements:[
      {id:'e1',name:'High-Risk AI Classification',status:'fail',description:'Credit scoring classified as high-risk under EU AI Act',risk:'Critical'},
      {id:'e2',name:'Conformity Assessment',status:'fail',description:'Third-party assessment required for high-risk AI',risk:'Critical'},
      {id:'e3',name:'Explainability Requirements',status:'warning',description:'Detailed explanation of AI decision-making',risk:'High'},
      {id:'e4',name:'Human Oversight Measures',status:'pass',description:'Human review capability for automated decisions',risk:'High'},
      {id:'e5',name:'Technical Documentation',status:'warning',description:'Comprehensive technical documentation',risk:'Medium'},
    ]},
  { id:'iso', name:'ISO 42001 AI Management', shortName:'ISO 42001', score:88, status:'compliant', color:'#8B5CF6', nextDeadline:'2026-05-01',
    requirements:[
      {id:'i1',name:'AI Governance Framework',status:'pass',description:'Organization-wide AI governance policy',risk:'High'},
      {id:'i2',name:'Risk Assessment Process',status:'pass',description:'Systematic AI risk identification and mitigation',risk:'High'},
      {id:'i3',name:'Continuous Monitoring',status:'pass',description:'Ongoing monitoring of AI system performance',risk:'Medium'},
      {id:'i4',name:'Incident Response',status:'warning',description:'AI incident management and response plan',risk:'Medium'},
      {id:'i5',name:'Supplier Management',status:'pass',description:'Third-party AI supplier governance',risk:'Low'},
    ]},
]
export const getOverallScore = () => Math.round(complianceFrameworks.reduce((s,f)=>s+f.score,0)/complianceFrameworks.length)
export const getGapAnalysis = () => complianceFrameworks.flatMap(f=>f.requirements.filter(r=>r.status!=='pass').map(r=>({framework:f.name,frameworkColor:f.color,requirement:r.name,status:r.status,risk:r.risk,description:r.description}))).sort((a,b)=>({Critical:0,High:1,Medium:2,Low:3}[a.risk]-{Critical:0,High:1,Medium:2,Low:3}[b.risk]))
