// All site copy, taken from VNV_Consultants_Company_Profile_v4.docx.
// Edit text here; layout lives in the components.
import dciHome from './assets/portfolio/cloud-dci-home.jpg'
import dciSequence from './assets/portfolio/cloud-dci-sequence.png'
import tParams from './assets/portfolio/t-support-parameters.png'
import tReview from './assets/portfolio/t-support-review.png'

export type Shot = { src: string; alt: string; caption: string; w: number; h: number }

export const about = {
  statement: 'We understand the engineering problem as well as the code that solves it.',
  paragraphs: [
    'VNV Consultants is a Mumbai-based engineering software and services company, founded in February 2025 with one goal: to transform engineering workflows for EPCM, plant and infrastructure organisations.',
    'We build products, solutions and services that remove repetitive manual effort from engineering tasks, improving both efficiency and accuracy. Beyond software, we support our clients with engineering job work and skilled manpower for EPC projects.',
    'Alongside CAD and engineering software, we design and deliver enterprise solutions on Microsoft Azure, SharePoint and Power Platform, data and analytics platforms, and AI-powered business automation for engineering, oil & gas and energy organisations.',
  ],
  facts: [
    { value: '2025', label: 'Founded in Mumbai, February 2025' },
    { value: '3', label: 'Senior developers and industry experts in the core team' },
    { value: '28+', label: 'Years of enterprise delivery on Microsoft platforms' },
  ],
}

export const services = [
  { name: 'CAD customization & automation', text: 'Custom .NET and Python tools for Autodesk, Bentley and Hexagon plant and building product lines, built around your specifications, standards and workflows.' },
  { name: 'Web application development', text: 'Web-based engineering tools for document control, tracking and calculation, giving project teams real-time visibility from any location.' },
  { name: 'Enterprise Microsoft solutions', text: 'SharePoint Online, Power Apps, Power Automate and Azure-hosted .NET and React applications that digitise approvals, document management, procurement and HSE workflows, plus SharePoint migrations and ERP integration.' },
  { name: 'AI, data & analytics', text: 'AI agents on Microsoft Foundry and Copilot Studio, Databricks and Microsoft Fabric data pipelines, and Power BI dashboards that turn project, ERP and finance data into decisions.' },
  { name: 'Engineering job work', text: 'Production engineering and drafting work delivered on Autodesk products, by a team that also understands the tools under the hood.' },
  { name: 'Manpower supply for EPC', text: 'Qualified engineering and design resources for EPC projects, currently supporting Kent Engineering, to scale your team when workload peaks.' },
]

export const platforms = [
  { group: 'Autodesk', items: 'AutoCAD Plant 3D and the wider Autodesk plant and building product line' },
  { group: 'Hexagon', items: 'Smart 3D (S3D)' },
  { group: 'Bentley Systems', items: 'Plant and building product lines' },
  { group: 'Technologies', items: '.NET, C#, Python, React, TypeScript, SQL Server, Oracle, web applications and machine learning' },
  { group: 'Microsoft Cloud', items: 'Azure, SharePoint Online, SharePoint Framework (SPFx), Power Apps, Power Automate, Dataverse and Azure DevOps' },
  { group: 'Data & AI', items: 'Microsoft Foundry (Agent Service, Azure OpenAI, RAG), Copilot Studio, Azure Databricks, Microsoft Fabric and Power BI' },
  { group: 'Enterprise integration', items: 'Microsoft Dynamics NAV, InEight, Kronos, ADP and custom REST/SOAP APIs' },
]

export type Project = {
  name: string
  tags: string
  text: string
  note?: string
  meta: string
  shots?: Shot[]
}

export const products: Project[] = [
  {
    name: 'Cloud-DCI',
    tags: 'Project document control index',
    text: 'A web-based tool for end-to-end management of project transmittals to clients, vendors, fabricators, site teams and procurement. Cloud-DCI gives real-time visibility of the master document list, tracks the status of every document, and provides graphical monitoring of approval codes.',
    meta: 'Proof of concept · JNK Industries, Thane',
    shots: [
      { src: dciHome, alt: 'Cloud-DCI home screen', caption: 'Cloud-DCI home screen', w: 1280, h: 648 },
      { src: dciSequence, alt: 'Cloud-DCI transmittal sequence diagram between controller, engineering and vendor', caption: 'Transmittal sequence diagram', w: 483, h: 435 },
    ],
  },
  {
    name: 'T-Support Sizing Tool',
    tags: 'Machine learning · Web',
    text: 'An ML-powered web application that calculates T-support sizes from piping loads. Using a pre-trained model for force and moment analysis, it predicts the optimal section size in line with the relevant codes and wind conditions.',
    meta: 'Status · Proof of concept',
    shots: [
      { src: tParams, alt: 'T-Support tool design parameters and wind pressure form', caption: 'Design parameters and wind pressure', w: 575, h: 346 },
      { src: tReview, alt: 'T-Support tool section recommendation and load combinations', caption: 'Section recommendation and load combinations', w: 420, h: 481 },
    ],
  },
  {
    name: 'Plant 3D Rotate Tool',
    tags: 'Autodesk Plant 3D',
    text: 'A custom application for Autodesk Plant 3D that rotates model entities and runs batch commands such as purge, zoom and save across drawings, turning a slow, error-prone manual task into an automated one.',
    note: 'The plant north orientation was changed to suit site conditions. The tool rotated the Plant 3D model entities across the project so that isometric drawings were generated with the correct orientation.',
    meta: 'Client · Plant Engineering India, Bengaluru',
  },
  {
    name: 'S3D Support Customization',
    tags: 'Hexagon Smart 3D',
    text: 'Specification-based support placement and Material Take-Off (MTO) checks for Smart 3D, improving the accuracy and speed of support design.',
    meta: 'Client · Kent Engineering India, Vikhroli',
  },
  {
    name: 'Configuration & Detail Drawing Generator',
    tags: 'Python · Web',
    text: 'A specification-based web application that converts your datasheets into GA (general arrangement) and detail fabrication drawings in DXF format. A web front end collects the datasheet inputs, the backend integrates with your Excel datasheets, and Python scripting generates the drawings automatically.',
    meta: 'Client · Confidential',
  },
  {
    name: 'Plant 3D Support Customization',
    tags: 'Autodesk Plant 3D',
    text: 'Python-based customization for primary and secondary supports in Plant 3D, including lightweight specification-based supports that keep DWG file sizes small. The tool validates and tags supports, flags non-standard configurations, and generates MTO reports from standards tables.',
    meta: 'Type · In-house product',
  },
]

export const enterprise: Project[] = [
  { name: 'BID Automation System', tags: 'Microsoft Foundry · AI agents', text: 'Foundry agents that analyse incoming RFPs, extract requirements and draft proposals, automating the RFP process for a business development team.', note: 'Bid-to-proposal time cut by 65%', meta: 'Energy services' },
  { name: 'Enterprise AI Knowledge Agent', tags: 'Microsoft Foundry · RAG', text: 'A retrieval-augmented agent on Foundry Agent Service, Azure OpenAI and Azure AI Search over SharePoint QHSE and policy documents, giving teams secure answers with cited sources.', meta: 'Energy services' },
  { name: 'Agentic AI Executive MIS', tags: 'Copilot Studio', text: 'A conversational assistant that lets C-level leaders query SharePoint datasets and operational MIS in plain language, without waiting for custom reports.', meta: 'Energy services' },
  { name: 'Enterprise Finance Reporting', tags: 'Azure Databricks · Power BI', text: 'Databricks pipelines across Bronze, Silver and Gold layers that turn raw ERP finance data into curated Delta tables, feeding Power BI dashboards for P&L, cost and budget-versus-actual reporting.', meta: 'Energy services' },
  { name: 'Enterprise Document Management System', tags: 'React · TypeScript', text: 'Built with React, TypeScript and REST APIs, with metadata tagging, role-based access control, multi-level approval workflows and cloud repository integration.', meta: 'Energy services' },
  { name: 'QHSE Event Reporting Platform', tags: 'Power Platform · SharePoint', text: 'Safety and quality workflows migrated from ProSapien to a native Power Platform and SharePoint architecture, covering HSE incident logging, risk matrix assessment and remediation tracking.', meta: 'Energy services' },
  { name: 'Procurement Automation & ERP Integration', tags: 'Power Apps · React · Dynamics NAV', text: 'A React purchase request application for multi-tier approvals and procurement tracking, and a mobile-responsive Power App that automates material requisition approvals and syncs approved requests into Microsoft Dynamics NAV.', meta: 'Energy services' },
  { name: 'SharePoint Online Migration', tags: 'SharePoint · ShareGate', text: 'Migration from SharePoint 2013 on-premises to SharePoint Online using ShareGate with zero data loss, with deprecated Nintex workflows and forms rebuilt on Power Automate and Power Apps.', meta: 'Engineering and EPC' },
  { name: 'Oil & Gas Collaboration and Knowledge Portals', tags: 'SharePoint · EPM', text: 'Collaboration and project management portals for global oil & gas clients, an enterprise knowledge management system for Kuwait Integrated Petroleum Industries Company (KIPIC), and an Enterprise Project Management framework for utility infrastructure clients in Saudi Arabia.', meta: 'Oil & gas and utilities' },
]

export const furtherExperience = [
  { name: 'Integration middleware', text: 'A custom .NET background service using REST APIs to synchronise timecards across InEight, Kronos and ADP, and C# integrations between SharePoint timesheets and Dynamics NAV 2009 over SOAP APIs.' },
  { name: 'Engineering intranet ERP', text: 'Modules for leave and overtime approvals, recruitment, appraisals, project planning and estimation, timesheets and engineering Material Take-Off (MTO).' },
  { name: 'SharePoint Framework web parts', text: 'Modern SPFx components built with React, TypeScript and Fluent UI for SharePoint Online.' },
  { name: 'Engineering systems heritage', text: 'Enterprise engineering intranets, ERP modules, timesheet and document management systems built on ASP.NET, C# and Oracle.' },
]

export const reasons = [
  { name: 'Engineers who code', text: 'Our developers understand piping, supports, isometrics and document control, so requirements are understood quickly and correctly.' },
  { name: 'Multi-platform expertise', text: 'One partner for Autodesk, Bentley and Hexagon customization, plus web applications and Microsoft cloud solutions.' },
  { name: 'Proven in live projects', text: 'Tools already in use with EPC and engineering clients in Mumbai, Thane and Bengaluru.' },
  { name: 'Built to your standards', text: 'Solutions follow your specifications, standards tables and project workflows.' },
  { name: 'Flexible engagement', text: 'Custom development, product licensing once a solution is productized, engineering job work or dedicated manpower.' },
  { name: 'Enterprise, data and AI depth', text: 'A team with 28+ years of enterprise delivery on Microsoft Azure, SharePoint, Power Platform and .NET, now extended with AI agents and modern data platforms.' },
]

export const contact = {
  company: 'VNV Consultants',
  address: 'Chandivali, Mumbai – 400072, Maharashtra, India',
  phone: '+91 70213 67289',
  phoneHref: 'tel:+917021367289',
  email: 'ajay.bhosale@vnv-consultants.com',
  udyam: 'MH-18-0421028',
  gstin: '27AIKPA9162F1Z9',
}
