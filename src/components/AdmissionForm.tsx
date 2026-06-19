const fields = [
  { name: "student", label: "Student Name", type: "text" },
  { name: "parent", label: "Parent Name", type: "text" },
  { name: "phone", label: "Phone", type: "tel" },
  { name: "email", label: "Email", type: "email" },
];

export function AdmissionForm() {
  return <form className="card grid gap-5 md:grid-cols-2" action="https://formsubmit.co/admissions@mvmmelagaram.edu.in" method="POST">{fields.map((field) => <label key={field.name} className="field">{field.label}<input name={field.name} type={field.type} required /></label>)}<label className="field">Class<select name="class" required><option value="">Select class</option><option>Nursery</option><option>LKG</option><option>UKG</option><option>Grade 1</option><option>Grade 2</option><option>Grade 3</option><option>Grade 4</option><option>Grade 5</option></select></label><label className="field md:col-span-2">Message<textarea name="message" rows={5} /></label><button className="button md:col-span-2" type="submit">Send admission enquiry</button></form>;
}
