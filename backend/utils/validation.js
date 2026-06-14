const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateEmail(email) {
  return EMAIL_REGEX.test(email);
}

function validateFacultyFields({ faculty_name, dept_name, email }) {
  if (!faculty_name || !dept_name || !email) {
    return 'Faculty name, department, and email are required fields';
  }
  if (!validateEmail(email)) {
    return 'Please provide a valid email address';
  }
  return null;
}

function parseFacultyName(faculty_name) {
  const nameParts = faculty_name.split(' ');
  return {
    first_name: nameParts[0] || '',
    last_name: nameParts.slice(1).join(' ') || ''
  };
}

module.exports = { EMAIL_REGEX, validateEmail, validateFacultyFields, parseFacultyName };
