const IQAC_RECORD_SELECT = `
  SELECT 
    ir.id as record_id,
    ir.faculty_id,
    CONCAT(f.first_name, ' ', COALESCE(f.last_name, '')) as faculty_name,
    ir.criteria_id,
    ir.sub_criteria,
    ir.period,
    ir.value as score,
    COALESCE(ir.evaluator_name, 'Self-Assessment') as evaluator_name,
    ir.recorded_at as evaluation_date,
    ir.comments,
    COALESCE(d.name, 'Unknown Department') as department,
    ir.evidence_doc as evidence
  FROM iqac_record ir 
  LEFT JOIN faculty f ON ir.faculty_id = f.id 
  LEFT JOIN department d ON f.department_id = d.id
`;

function buildIqacQuery(facultyId) {
  if (facultyId) {
    return {
      sql: IQAC_RECORD_SELECT + ' WHERE ir.faculty_id = ? ORDER BY ir.id DESC',
      params: [facultyId]
    };
  }
  return {
    sql: IQAC_RECORD_SELECT + ' ORDER BY ir.id DESC',
    params: []
  };
}

function formatIqacResults(results, naacCriteria) {
  return results.map(record => {
    const criteria = naacCriteria[record.criteria_id] || { name: 'Unknown', code: 'N/A' };
    const scoreOutOf10 = Math.round((record.score / 100) * 10);
    return {
      ...record,
      criteria_name: criteria.name,
      criteria_code: criteria.code,
      score_out_of_10: scoreOutOf10
    };
  });
}

module.exports = { IQAC_RECORD_SELECT, buildIqacQuery, formatIqacResults };
