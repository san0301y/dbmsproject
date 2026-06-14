function getOrCreateDepartment(connection, deptName, callback) {
  const getDeptSql = 'SELECT id FROM department WHERE name = ? OR LOWER(name) = LOWER(?) LIMIT 1';

  connection.query(getDeptSql, [deptName, deptName], (err, deptResults) => {
    if (err) {
      return callback(err);
    }

    if (deptResults.length > 0) {
      return callback(null, deptResults[0].id);
    }

    const insertDeptSql = 'INSERT INTO department (name) VALUES (?)';
    connection.query(insertDeptSql, [deptName], (err, deptInsertResult) => {
      if (err) {
        return callback(err);
      }
      callback(null, deptInsertResult.insertId);
    });
  });
}

module.exports = { getOrCreateDepartment };
