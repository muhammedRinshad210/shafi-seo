const steps = [
  ['Set the goal', 'We agree on what counts as a useful enquiry, which customers you want to reach and how to measure progress.'],
  ['Review the site', 'I check search data, page content and technical issues, then rank the fixes by impact and effort.'],
  ['Make changes', 'I update the pages or work with your team on specific tasks, with clear instructions and checks for each one.'],
  ['Review results', 'We look at search clicks alongside calls, bookings or sales and decide where to focus next.'],
];

export function Process() {
  return (
    <section className="section panel" id="process">
      <div className="wrap">
        <div className="label">Process</div>
        <h2>How we’ll work together.</h2>
        <ol className="steps">
          {steps.map(([title, body], i) => (
            <li key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{body}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
