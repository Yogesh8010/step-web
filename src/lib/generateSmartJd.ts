export interface SmartJdResult {
  description: string;
  responsibilities: string[];
}

/**
 * Generates an intelligent, role-tailored and tag-aware Job Description and Key Responsibilities.
 * Dynamically adapts to sales, customer support, retail store, loss prevention, software engineering,
 * manufacturing, finance, or any arbitrary tags provided in the job sheet.
 */
export function generateSmartJd(job: {
  title: string;
  tags?: string[];
  salary?: string;
  location?: string;
  company?: string;
  type?: string;
}): SmartJdResult {
  const title = (job.title || "Job Position").trim();
  const rawTags = Array.isArray(job.tags) ? job.tags : [];
  
  // Clean tags: remove newlines, carriage returns, and empty items
  const tags = rawTags
    .flatMap(t => String(t).split(/[\r\n,]+/))
    .map(t => t.trim())
    .filter(t => t.length > 0 && !/^sas$/i.test(t));

  const location = (job.location || "India").trim();
  const salary = (job.salary && job.salary !== "Not Disclosed") ? job.salary.trim() : null;
  const titleLower = title.toLowerCase();
  const tagsLower = tags.map(t => t.toLowerCase()).join(" ");
  const tagListStr = tags.slice(0, 4).join(", ");

  // Domain Detection
  const isLossPrevention = /loss prevention|security|shrinkage|surveillance|prevention/.test(titleLower) || 
    /fefo|cycle count|write-off|write-offs|second sale|theft|shrinkage|cleanliness/.test(tagsLower);

  const isStoreRetail = !isLossPrevention && (
    /store|retail|cashier|inventory|stock|warehouse|merchandise|floor executive/.test(titleLower) ||
    /margins|stock reports|store cleanliness|stock intake|merchandise|fefo|cycle count/.test(tagsLower)
  );

  const isSalesMetrics = /metrics|margins|forecast|stock reports/.test(titleLower) || 
    /forecast|track metrics|margins|stock reports/.test(tagsLower);

  const isCustomerSupport = /customer|support|bpo|voice|call|telecalling|cce|csa|csr|helpdesk/.test(titleLower) || 
    /domestic process|international shift|voice|chat process|inbound|outbound|customer support/.test(tagsLower);

  const isSales = !isCustomerSupport && (
    /sales|bde|business development|marketing|inside sales|telecaller|b2b|b2c|field sales|account executive/.test(titleLower) || 
    /field sales|edtech|b2b|lead generation|client acquisition|direct sales|closing/.test(tagsLower)
  );

  const isTech = /developer|engineer|software|frontend|backend|full stack|react|python|java|devops|qa|data|cloud|programmer|architect/.test(titleLower) || 
    /react|node|javascript|typescript|python|sql|html|css|api|mongodb|aws|docker/.test(tagsLower);

  const isFinance = /account|finance|gst|tax|billing|audit|tally|bookkeeper/.test(titleLower) || 
    /tally|gst|accounting|invoicing|tds|reconciliation/.test(tagsLower);

  const isManufacturing = /smt|pcb|assembly|machine operator|cleanroom|technician|plant|production|maintenance|mechanical|electrical/.test(titleLower) || 
    /smt|pcb|ipc|cleanroom|cnc|tooling|fabrication/.test(tagsLower);

  // 1. Generate Targeted Description
  let description = "";

  if (isLossPrevention) {
    const keySkills = tags.length > 0 ? tags.slice(0, 3).join(", ") : "cycle counts, inventory audits and loss mitigation";
    description = `Step-Up Career is actively recruiting for the ${title} position based in ${location}. In this role, you will be responsible for safeguarding store merchandise, executing regular inventory audits (${keySkills}), minimizing product write-offs, and enforcing shrinkage prevention guidelines. This role offers strong career progression in an established retail and supply chain operations network.`;
  } else if (isSalesMetrics) {
    const keySkills = tags.length > 0 ? tags.slice(0, 3).join(", ") : "sales forecasting, margin calculation and stock analysis";
    description = `Step-Up Career is hiring an analytical ${title} in ${location}. The role centers on analyzing product sales performance, tracking gross margins, preparing accurate stock movement reports (${keySkills}), and coordinating with commercial teams to optimize retail turnaround.`;
  } else if (isCustomerSupport) {
    const process = tagsLower.includes("international") ? "international shift process" : tagsLower.includes("domestic") ? "domestic support process" : "customer service operations";
    const audience = tagsLower.includes("fresher") ? "freshers and experienced professionals" : "qualified candidates";
    description = `Step-Up Career is welcoming applications from ${audience} for the ${title} role in ${location}. Working in a dynamic ${process}, you will deliver high-quality query resolution across voice, chat, and email channels. Key requirements include professional communication, patience, and proficiency in ${tagListStr || "customer service protocols"}.`;
  } else if (isSales) {
    const sector = tagsLower.includes("edtech") ? "EdTech educational solutions" : tagsLower.includes("field") ? "field sales & territory expansion" : "B2B & B2C client acquisition";
    description = `Step-Up Career is seeking a driven ${title} to spearhead ${sector} in ${location}. You will engage prospective clients, conduct product demonstrations, negotiate commercial terms, and achieve monthly revenue targets. Strong verbal communication, persistence, and skills in ${tagListStr || "consultative selling"} are essential for success.`;
  } else if (isStoreRetail) {
    description = `Step-Up Career is recruiting for the ${title} role in ${location}. You will oversee floor operations, assist customer inquiries, manage inventory display, and support daily point-of-sale billing and shelf replenishment. A great opportunity for candidates with a customer-friendly attitude and skills in ${tagListStr || "store operations"}.`;
  } else if (isTech) {
    description = `Step-Up Career is recruiting a talented ${title} for engineering delivery in ${location}. You will design, develop, and maintain high-performance software features utilizing ${tagListStr || "modern engineering standards"}. Ideal for engineers passionate about writing clean, reliable code and collaborating within modern development cycles.`;
  } else if (isFinance) {
    description = `Step-Up Career is hiring a detail-oriented ${title} in ${location}. You will manage day-to-day accounting entries, client invoicing, bank reconciliations, and tax compliance utilizing ${tagListStr || "standard accounting software"}. Suitable for analytical candidates with strong numeracy and audit readiness.`;
  } else if (isManufacturing) {
    description = `Step-Up Career is hiring a skilled ${title} for plant and hardware operations in ${location}. You will operate assembly/production equipment, perform quality checks, and uphold industrial safety standards utilizing ${tagListStr || "standard technical SOPs"}.`;
  } else {
    // Dynamic Fallback from Tags
    const skillsMention = tagListStr ? `with verified competencies in ${tagListStr}` : "with strong operational aptitude";
    description = `Step-Up Career is exclusively managing the recruitment drive for the verified ${title} role in ${location}. The selected candidate will handle day-to-day execution ${skillsMention}, coordinate with department managers, and ensure high operational quality standards across all deliverables.`;
  }

  // 2. Generate Targeted Key Responsibilities
  const responsibilities: string[] = [];

  if (isLossPrevention) {
    responsibilities.push(
      tagsLower.includes("fefo")
        ? "Enforce strict FEFO (First-Expired, First-Out) stock rotation to minimize product expiration and shrinkage."
        : "Conduct systematic cycle counts and physical inventory verification across retail floor zones."
    );
    responsibilities.push(
      tagsLower.includes("write-off") || tagsLower.includes("second sale")
        ? "Audit write-off logs, monitor second-sale item processing, and reconcile inventory markdown discrepancies."
        : "Monitor surveillance feeds, security checkpoints, and customer checkout flows to prevent asset loss."
    );
    responsibilities.push(
      tagsLower.includes("cleanliness")
        ? "Ensure complete store cleanliness, safety compliance, and proper aisle organization during shift handovers."
        : "Perform daily security checks and maintain accurate audit logs of inventory movement."
    );
    responsibilities.push("Coordinate with store management and security leads to report variances and implement preventative protocols.");
  } else if (isSalesMetrics) {
    responsibilities.push("Forecast weekly and monthly sales metrics and reconcile targets against actual revenue performance.");
    responsibilities.push("Track product gross margins, pricing trends, and category profitability across inventory lines.");
    responsibilities.push("Compile and distribute comprehensive stock reports, aging analysis, and replenishment schedules.");
    responsibilities.push("Collaborate with warehouse and retail managers to align stock availability with demand forecasts.");
  } else if (isCustomerSupport) {
    responsibilities.push("Manage inbound and outbound customer interactions via voice, email, or chat with professional etiquette.");
    responsibilities.push(
      tagsLower.includes("international")
        ? "Adhere to international process quality standards, accent neutral communication, and rotational shift schedules."
        : tagsLower.includes("domestic")
        ? "Deliver fast, empathetic query resolution tailored to domestic process requirements and regional customer expectations."
        : "Resolve customer grievances within designated First Contact Resolution (FCR) and SLA benchmarks."
    );
    responsibilities.push("Log all ticket notes, customer feedback, and escalation updates accurately in CRM databases.");
    responsibilities.push(
      tagsLower.includes("freshers") || tagsLower.includes("fresher")
        ? "Actively participate in product training, call calibration sessions, and quality improvement feedback."
        : "Proactively identify recurring customer friction points and recommend service workflow improvements."
    );
  } else if (isSales) {
    responsibilities.push(
      tagsLower.includes("edtech")
        ? "Counsel prospective students and working professionals, recommending tailored EdTech courses and closing enrollments."
        : tagsLower.includes("field")
        ? "Conduct targeted field visits, in-person demos, and direct merchant/client meetings across assigned territory."
        : "Prospect qualified business leads through cold outreach, referrals, and inbound pipeline follow-ups."
    );
    responsibilities.push("Conduct high-impact product presentations, address client objections, and negotiate commercial terms.");
    responsibilities.push("Consistently achieve monthly revenue and lead conversion targets with documented CRM updates.");
    responsibilities.push("Build and nurture long-term client relationships to drive repeat business, upsells, and territory referrals.");
  } else if (isStoreRetail) {
    responsibilities.push("Welcome customers on the retail floor, understand product requirements, and provide guided recommendations.");
    responsibilities.push("Operate POS billing terminals, handle cash/card payments, and ensure 100% register accuracy.");
    responsibilities.push("Assist with incoming shipment receipt, barcode tagging, shelf restocking, and merchandise visual display.");
    responsibilities.push("Maintain retail floor cleanliness, inventory organization, and assist in periodic stock auditing.");
  } else if (isTech) {
    responsibilities.push(`Build, optimize, and maintain responsive features using ${tags.slice(0, 3).join(", ") || "core technical frameworks"}.`);
    responsibilities.push("Write clean, modular, and well-tested code following industry best practices and design patterns.");
    responsibilities.push("Collaborate with cross-functional product managers and QA engineers through agile sprint reviews.");
    responsibilities.push("Troubleshoot production defects, monitor system performance, and maintain clear technical documentation.");
  } else if (isFinance) {
    responsibilities.push(`Process day-to-day ledger entries, purchase orders, and customer billing using ${tags.slice(0, 3).join(", ") || "accounting systems"}.`);
    responsibilities.push("Ensure timely GST return preparation, TDS compliance, and audit trail record keeping.");
    responsibilities.push("Perform monthly bank reconciliations, accounts payable/receivable follow-ups, and balance sheet reporting.");
    responsibilities.push("Coordinate with cross-department teams to resolve vendor invoicing queries and track cash flow.");
  } else if (isManufacturing) {
    responsibilities.push(`Operate and monitor production equipment according to standard operating procedures (SOPs).`);
    responsibilities.push("Conduct physical quality inspections on assembly lines to verify tolerance and finish criteria.");
    responsibilities.push("Maintain equipment cleanliness, perform routine operator maintenance, and report mechanical defects.");
    responsibilities.push("Adhere strictly to personal protective equipment (PPE) requirements and plant industrial safety protocols.");
  } else {
    // Arbitrary tags fallback: explicitly weave the tags into the bullet points
    if (tags.length >= 2) {
      responsibilities.push(`Apply dedicated operational expertise in ${tags[0]} and ${tags[1]} to execute day-to-day requirements.`);
    } else if (tags.length === 1) {
      responsibilities.push(`Execute core assignments with practical proficiency in ${tags[0]}.`);
    } else {
      responsibilities.push(`Execute primary responsibilities and operational tasks designated for the ${title} position.`);
    }

    if (tags.length >= 3) {
      responsibilities.push(`Oversee workflows involving ${tags.slice(2).join(", ")} while maintaining strict quality adherence.`);
    } else {
      responsibilities.push(`Collaborate with shift supervisors and team members to ensure smooth daily operational flow.`);
    }

    responsibilities.push(`Maintain accurate activity documentation, status updates, and compliance with company policies.`);
    responsibilities.push(`Proactively identify workflow challenges and escalate issues promptly to ensure timely deliverable completion.`);
  }

  return { description, responsibilities };
}
