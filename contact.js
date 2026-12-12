// Put the team's email address between the quotes to show the contact button.
const CONTACT_EMAIL = "";
if (CONTACT_EMAIL) {
  const a = document.getElementById("mail");
  a.href = "mailto:" + CONTACT_EMAIL;
  a.hidden = false;
  document.getElementById("soon").hidden = true;
}
