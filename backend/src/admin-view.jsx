import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { statuses } from "./enquiries.js";
import { contactLabels, contentSections } from "./site-content.js";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Karachi",
  dateStyle: "medium",
  timeStyle: "short",
});

function AdminLayout({ title, signedIn, activePath = "", children }) {
  const navItems = [
    ["/admin", "Dashboard"],
    ["/admin/enquiries", "Messages"],
    ["/admin/projects", "Projects"],
    ...Object.entries(contentSections).map(([section, label]) => [`/admin/content/${section}`, label]),
  ];
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <meta name="robots" content="noindex,nofollow" />
        <title>{`${title} · Soft Hill Admin`}</title>
        <link rel="stylesheet" href="/admin/style.css" />
        {signedIn && <script src="/admin/content-fields.js" defer />}
      </head>
      <body>
        <header>
          <div className="shell header-row">
            <a className="brand" href="/admin">
              <span className="brand-mark" aria-hidden="true">S</span>
              <span className="brand-text">Soft Hill</span>
              <span className="brand-tag">Admin</span>
            </a>
            {signedIn && (
              <>
                <nav className="admin-nav" aria-label="Admin sections">
                  {navItems.map(([href, label]) => (
                    <a key={href} href={href} aria-current={href === activePath ? "page" : undefined}>{label}</a>
                  ))}
                </nav>
                <form method="post" action="/admin/logout">
                  <button type="submit" className="signout-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                      <polyline points="16 17 21 12 16 7" />
                      <line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                    Sign out
                  </button>
                </form>
              </>
            )}
          </div>
        </header>
        <main className="shell">{children}</main>
      </body>
    </html>
  );
}

function renderPage(title, content, signedIn = false, activePath = "") {
  const markup = renderToStaticMarkup(<AdminLayout title={title} signedIn={signedIn} activePath={activePath}>{content}</AdminLayout>);
  return markup.startsWith("<!DOCTYPE") ? markup : `<!doctype html>${markup}`;
}

export function dashboardView() {
  const sections = [
    ["Services", "Update the services shown on your website.", "/admin/content/services", "Manage services"],
    ["Blogs", "Write new articles and edit existing ones.", "/admin/content/blogs", "Manage blogs"],
    ["Projects", "Update your portfolio and project covers.", "/admin/projects", "Manage projects"],
    ["Contact Us", "Change your phone, email or WhatsApp details.", "/admin/content/contact", "Edit contact details"],
    ["About Us", "Update the profiles on your About Us page.", "/admin/content/about", "Manage about"],
  ];
  return renderPage("Dashboard", <>
    <div className="dashboard-heading"><h1>Dashboard</h1></div>
    <h2 className="dashboard-section-title">Website content</h2>
    <div className="dashboard-grid">
      {sections.map(([title, description, href, action]) => (
        <section className="panel dashboard-card" key={href}>
          <h3>{title}</h3>
          <p>{description}</p>
          <a className="action" href={href}>{action}</a>
        </section>
      ))}
    </div>
    <section className="panel dashboard-messages">
      <div><h2>Messages</h2><p>Read messages sent through the Contact Us form.</p></div>
      <a className="action" href="/admin/enquiries">Open inbox</a>
    </section>
  </>, true, "/admin");
}

export function contentList(section, entries, saved) {
  const base = "/admin/content/" + section;
  return renderPage(contentSections[section], (
    <section className="panel stack">
      <h1>{contentSections[section]}</h1>
      {saved && <p role="status">Changes saved. Published entries appear on the website.</p>}
      <a className="action" href={base + "/new"}>{section === "about" ? "Add profile" : section === "services" ? "Add service" : "Add article"}</a>
      {entries.length ? <div className="table-wrap"><table>
        <thead><tr><th>Title</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>{entries.map((entry) => {
          const url = base + "/entry/" + entry.slug;
          return <tr key={entry.slug}>
            <td><a href={url}>{entry.title}</a></td>
            <td><span className={`badge ${entry.published === false ? "new" : "closed"}`}>{entry.published === false ? "Draft" : "On website"}</span></td>
            <td><a className="action" href={url + "/edit"}>Edit</a></td>
          </tr>;
        })}</tbody>
      </table></div> : <p>No entries yet.</p>}
    </section>
  ), true, base);
}

function ContentBlock({ heading = "", body = "", service }) {
  return <fieldset className="stack">
    <label>Heading<input name="heading" maxLength={200} defaultValue={heading} /></label>
    <label>{service ? "Description" : "Paragraph"}<textarea name="body" rows={4} maxLength={12000} defaultValue={body} /></label>
    <button type="button" className="secondary-action" data-remove-block="">Remove {service ? "item" : "section"}</button>
  </fieldset>;
}

function ImageUploadFields({ existing, label = "Cover image" }) {
  return <>
    <label>{label} (optional)<input name="photo" type="file" accept="image/jpeg,image/png,image/webp" /></label>
    <small>JPG, PNG or WebP, up to 5 MB.</small>
    {existing && <label className="checkbox"><input type="checkbox" name="removePhoto" value="yes" /> Remove current image</label>}
  </>;
}

export function contentEntryEditor(section, entry = {}, existing = false, error = "") {
  if (section === "about") return aboutEntryEditor(entry, existing, error);
  const service = section === "services";
  const blocks = (service ? entry.deliverables : entry.sections) || [];
  return renderPage(existing ? "Edit entry" : "Add entry", (
    <section className="panel stack editor">
      <a href={"/admin/content/" + section}>Back to {contentSections[section]}</a>
      <h1>{existing ? "Edit" : "Add"} {service ? "service" : "article"}</h1>
      {error && <p role="alert" className="notice">{error}</p>}
      <form className="stack" method="post" encType={service ? undefined : "multipart/form-data"}>
        <label>Title<input name="title" maxLength={150} defaultValue={entry.title} required /></label>
        <label>Short description<textarea name="summary" rows={3} maxLength={600} defaultValue={entry.summary} required /></label>
        {service ? <label>Service overview<textarea name="introduction" rows={5} maxLength={4000} defaultValue={entry.introduction} required /></label>
          : <>
            <label>Category<input name="category" maxLength={80} defaultValue={entry.category} required /></label>
            <ImageUploadFields existing={existing} />
          </>}
        <h2>{service ? "What’s included" : "Article content"}</h2>
        <div className="stack" data-content-blocks="">
          {(blocks.length ? blocks : [["", ""]]).map(([heading, body], index) => <ContentBlock key={index} heading={heading} body={body} service={service} />)}
        </div>
        <template data-content-template=""><ContentBlock service={service} /></template>
        <button type="button" className="secondary-action" data-add-block="">Add {service ? "another item" : "another section"}</button>
        <details className="editor-options" open={error ? true : undefined}>
          <summary>Optional settings</summary>
          <div className="stack">
            <label>Page address<input name="slug" pattern="[a-z0-9]+(-[a-z0-9]+)*" maxLength={80} defaultValue={entry.slug} readOnly={existing} placeholder="Automatic from title" /></label>
            {service && <>
              <label>Icon symbol<input name="symbol" maxLength={20} defaultValue={entry.symbol} placeholder="✦" /></label>
              <label>Related project page addresses (one per line)<textarea name="relatedProjects" rows={3} defaultValue={entry.relatedProjects?.join("\n")} /></label>
            </>}
          </div>
        </details>
        <div className="editor-actions">
          <label className="checkbox"><input type="checkbox" name="published" value="yes" defaultChecked={entry.published ?? true} /> Show on website</label>
          <button type="submit">Save {service ? "service" : "article"}</button>
          <a href={"/admin/content/" + section}>Cancel</a>
        </div>
      </form>
    </section>
  ), true, "/admin/content/" + section);
}

function aboutEntryEditor(entry, existing, error) {
  const heading = existing ? "Edit about profile" : "Add about profile";
  return renderPage(heading, <section className="panel stack editor">
    <a href="/admin/content/about">Back to About Us</a>
    <h1>{heading}</h1>
    {error && <p role="alert" className="notice">{error}</p>}
    <form className="stack" method="post" encType="multipart/form-data">
      <label>Full name<input name="title" maxLength={100} defaultValue={entry.title} required /></label>
      <label>Role (optional)<input name="role" maxLength={100} defaultValue={entry.role} /></label>
      <label>Short bio (optional)<textarea name="bio" rows={4} maxLength={1200} defaultValue={entry.bio} /></label>
      <ImageUploadFields existing={existing} label="Profile photo" />
      <label>LinkedIn profile<input name="linkedin" type="url" maxLength={250} defaultValue={entry.linkedin} required /></label>
      <label>Public email (optional)<input name="email" type="email" maxLength={254} defaultValue={entry.email} /></label>
      <label>Instagram profile (optional)<input name="instagram" type="url" maxLength={250} placeholder="https://www.instagram.com/name" defaultValue={entry.instagram} /></label>
      <label className="checkbox"><input type="checkbox" name="published" value="yes" defaultChecked={entry.published ?? true} /> Show on website</label>
      <button type="submit">Save profile</button>
    </form>
  </section>, true, "/admin/content/about");
}

export function contentEntryView(section, entry) {
  const base = "/admin/content/" + section;
  const url = base + "/entry/" + entry.slug;
  return renderPage(entry.title, <section className="panel stack">
    <a href={base}>Back to {contentSections[section]}</a>
    <h1>{entry.title}</h1>
    <p>{entry.published === false ? "Draft" : "Published"} · {entry.slug}</p>
    <p>{entry.summary}</p>
    {entry.category && <p>Category · {entry.category}</p>}
    {entry.symbol && <p>Icon · {entry.symbol}</p>}
    {entry.introduction && <p>{entry.introduction}</p>}
    {!!entry.relatedProjects?.length && <p>Related projects · {entry.relatedProjects.join(", ")}</p>}
    {entry.role && <p>{entry.role}</p>}
    {entry.bio && <p className="message">{entry.bio}</p>}
    {entry.linkedin && <p><a href={entry.linkedin}>LinkedIn profile</a></p>}
    {(entry.sections || entry.deliverables || []).map(([heading, body], index) => <div key={index}><h2>{heading}</h2><p>{body}</p></div>)}
    <p><a href={url + "/edit"}>Edit</a>{" · "}<a href={url + "/delete"}>Delete</a></p>
  </section>, true, base);
}

export function confirmContentRemoval(title, message, back) {
  const active = back.startsWith("/admin/content/contact") ? "/admin/content/contact" : back.split("/entry/")[0];
  return renderPage(title, <section className="panel stack">
    <h1>{title}</h1>
    <p>{message}</p>
    <form method="post"><button type="submit">Confirm</button></form>
    <a href={back}>Cancel</a>
  </section>, true, active);
}

export function contactEditor(contact, error = "", saved = false) {
  return renderPage("Contact Us", <section className="panel stack">
    <h1>Contact Us</h1>
    {saved && <p role="status">Contact details saved.</p>}
    {error && <p role="alert" className="notice">{error}</p>}
    <form className="stack" method="post">
      {Object.entries(contactLabels).map(([key, label]) => <label key={key}>{label}
        <input name={key} type={key === "email" ? "email" : ["facebook", "instagram", "x"].includes(key) ? "url" : ["phone", "whatsapp"].includes(key) ? "tel" : "text"} maxLength={500} defaultValue={contact[key]} />
      </label>)}
      <button type="submit">Save contact details</button>
    </form>
    {Object.values(contact).some(Boolean) && <a href="/admin/content/contact/clear">Clear contact details</a>}
  </section>, true, "/admin/content/contact");
}

export function loginView(error = "") {
  return renderPage("Sign in", (
    <section className="panel login">
      <h1>Admin sign in</h1>
      {error && <p role="alert" className="notice">{error}</p>}
      <form className="stack" method="post" action="/admin/login">
        <label>Username<input name="username" autoComplete="username" required maxLength={80} /></label>
        <label>Password<input name="password" type="password" autoComplete="current-password" required maxLength={256} /></label>
        <button type="submit">Sign in</button>
      </form>
    </section>
  ));
}

export function inboxView({ enquiries, hasNext, status, page }) {
  const filters = Object.entries({ all: "All messages", ...statuses });
  const pageHref = (number) => `/admin/enquiries?status=${status}&page=${number}`;

  return renderPage("Messages", (
    <>
      <h1>Messages</h1>
      <nav className="filters" aria-label="Filter enquiries">
        {filters.map(([key, label]) => (
          <a key={key} href={`/admin/enquiries?status=${key}`} aria-current={key === status ? "page" : undefined}>{label}</a>
        ))}
      </nav>
      <section className="panel">
        {enquiries.length > 0 ? (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Name</th><th>Email</th><th>Status</th><th>Received</th></tr></thead>
              <tbody>
                {enquiries.map(({ id, name, email, status: state, created_at: created }) => (
                  <tr key={id}>
                    <td><a href={`/admin/enquiries/${id}`}>{name}</a></td>
                    <td>{email}</td>
                    <td><span className={`badge ${state}`}>{statuses[state]}</span></td>
                    <td>{dateFormat.format(created)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p>No messages in this view.</p>}
      </section>
      {(page > 1 || hasNext) && (
        <nav className="pagination" aria-label="Enquiry pages">
          {page > 1 && <a href={pageHref(page - 1)}>Previous</a>}
          <span>Page {page}</span>
          {hasNext && <a href={pageHref(page + 1)}>Next</a>}
        </nav>
      )}
    </>
  ), true, "/admin/enquiries");
}

export function enquiryView(enquiry) {
  const { id, name, email, phone, message, status, created_at: created } = enquiry;
  return renderPage(name, (
    <>
      <a className="back" href="/admin/enquiries">‹ All messages</a>
      <h1>{name}</h1>
      <div className="detail">
        <section className="panel"><h2>Message</h2><p className="message">{message}</p></section>
        <aside className="panel stack">
          <dl>
            <dt>Received</dt><dd>{dateFormat.format(created)}</dd>
            <dt>Email</dt><dd><a href={`mailto:${email}`}>{email}</a></dd>
            <dt>Phone</dt><dd><a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a></dd>
          </dl>
          <form className="stack" method="post" action={`/admin/enquiries/${id}/status`}>
            <label>
              Status
              <select name="status" defaultValue={status}>
                {Object.entries(statuses).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
              </select>
            </label>
            <button type="submit">Save status</button>
          </form>
        </aside>
      </div>
    </>
  ), true, "/admin/enquiries");
}

export function errorView(message) {
  return renderPage("Unable to complete request", (
    <section className="panel">
      <h1>Unable to complete request</h1>
      <p>{message}</p>
      <a href="/admin">Back to admin</a>
    </section>
  ));
}

export function projectsView(projects) {
  return renderPage("Projects", (
    <>
      <div className="heading-row">
        <h1>Projects</h1>
        <a className="action" href="/admin/projects/new">New project</a>
      </div>
      <section className="panel">
        {projects.length > 0 ? (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Title</th><th>Category</th><th>Visibility</th><th>Actions</th></tr></thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project.slug}>
                    <td><a href={`/admin/projects/${encodeURIComponent(project.slug)}/edit`}>{project.title}</a></td>
                    <td>{project.category}</td>
                    <td><span className={`badge ${project.published ? "closed" : "new"}`}>{project.published ? "Published" : "Draft"}</span></td>
                    <td><a className="action" href={`/admin/projects/${encodeURIComponent(project.slug)}/edit`}>Edit</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p>No projects have been added yet.</p>}
      </section>
    </>
  ), true, "/admin/projects");
}

export function projectEditor(project = null, error = "") {
  const title = project?.slug ? "Edit project" : "New project";
  const action = project?.slug ? `/admin/projects/${encodeURIComponent(project.slug)}/edit` : "/admin/projects/new";
  return renderPage(title, (
    <>
      <a className="back" href="/admin/projects">‹ All projects</a>
      <h1>{title}</h1>
      <form className="panel stack editor" method="post" action={action} encType="multipart/form-data">
        {error && <p role="alert" className="notice">{error}</p>}
        <label>Title<input name="title" required maxLength={100} defaultValue={project?.title} /></label>
        <label>Category<input name="category" required maxLength={80} defaultValue={project?.category} /></label>
        <label>Summary<textarea name="summary" rows={2} required maxLength={350} defaultValue={project?.summary} /></label>
        <label>Challenge<textarea name="challenge" rows={3} required maxLength={2000} defaultValue={project?.challenge} /></label>
        <label>Approach<textarea name="approach" rows={3} required maxLength={2000} defaultValue={project?.approach} /></label>
        <label>Key features, one per line<textarea name="features" rows={4} required maxLength={1608} defaultValue={project?.features?.join("\n")} /></label>
        <label>Live website URL<input name="website_url" type="url" maxLength={500} defaultValue={project?.website_url || ""} /></label>
        <ImageUploadFields existing={Boolean(project?.slug)} />
        <details className="editor-options" open={error ? true : undefined}>
          <summary>Optional settings</summary>
          <div className="stack">
            {!project?.slug && <label>Page address<input name="slug" maxLength={80} pattern="[a-z0-9]+(-[a-z0-9]+)*" placeholder="Automatic from title" defaultValue={project?.slugInput} /></label>}
            <label className="checkbox"><input type="checkbox" name="is_reference" value="yes" defaultChecked={project?.is_reference} /> Label as a reference website</label>
          </div>
        </details>
        <label className="checkbox">
          <input type="checkbox" name="published" value="yes" defaultChecked={project?.published ?? true} /> Publish on the website
        </label>
        <button type="submit">Save project</button>
      </form>
    </>
  ), true, "/admin/projects");
}
