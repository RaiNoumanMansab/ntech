import React from "react";
import { readFile } from "node:fs/promises";
import { renderToStaticMarkup } from "react-dom/server";
import { statuses } from "./enquiries.js";
import { contactLabels, contentSections } from "./site-content.js";

export const adminStyles = (await readFile(new URL("./admin.css", import.meta.url), "utf8")).replace(/\r\n?/g, "\n");

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Karachi",
  dateStyle: "medium",
  timeStyle: "short",
});

function AdminLayout({ title, signedIn, activePath = "", indexable = false, children }) {
  const navItems = [
    ["/admin", "Dashboard"],
    ["/admin/enquiries", "Messages"],
    ["/admin/chats", "Chat History"],
    ["/admin/projects", "Projects"],
    ...Object.entries(contentSections).map(([section, label]) => [`/admin/content/${section}`, label]),
  ];
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <meta name="robots" content={indexable ? "index,follow" : "noindex,nofollow"} />
        <meta name="description" content={signedIn
          ? "Manage Soft Hill Technology website content and contact enquiries."
          : "Sign in to the Soft Hill Technology administration panel."} />
        <title>{`${title} · Soft Hill Admin`}</title>
        <link rel="icon" href="/admin/favicon.png" type="image/png" sizes="64x64" />
        {signedIn
          ? <link rel="stylesheet" href="/admin/style.css" />
          : <style dangerouslySetInnerHTML={{ __html: adminStyles }} />}
        {signedIn && <script src="/admin/content-fields.js" defer />}
      </head>
      <body>
        <header className={signedIn ? "admin-header" : "admin-header admin-header-guest"}>
          <div className="shell header-row">
            <a className="brand" href="/admin">
              <img className="brand-logo" src="/admin/logo.webp" width={144} height={46} alt="Soft Hill Technology" />
            </a>
            {signedIn && (
              <>
                <button type="button" className="admin-menu-toggle" aria-controls="admin-navigation" aria-expanded="false" data-admin-menu-toggle>Menu<span className="message-count" data-message-count hidden /></button>
                <nav className="admin-nav" id="admin-navigation" aria-label="Admin sections">
                  {navItems.map(([href, label]) => (
                    <a key={href} href={href} aria-current={href === activePath ? "page" : undefined}>
                      {href === "/admin/enquiries" && <svg className="message-nav-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></svg>}
                      {label}
                      {href === "/admin/enquiries" && <span className="message-count" data-message-count hidden />}
                    </a>
                  ))}
                </nav>
                <form className="admin-signout" method="post" action="/admin/logout">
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
        <main className={signedIn ? "shell" : "shell guest-main"}>
          {children}
          {signedIn && <dialog className="admin-editor-dialog" aria-labelledby="admin-dialog-title" data-editor-dialog>
            <div className="admin-dialog-header">
              <h2 id="admin-dialog-title">Add entry</h2>
              <button type="button" className="secondary-action" data-close-editor aria-label="Close form">×</button>
            </div>
            <div className="admin-dialog-body" data-editor-body />
          </dialog>}
          {signedIn && <dialog className="admin-editor-dialog delete-dialog" aria-labelledby="delete-dialog-title" aria-describedby="delete-dialog-message" data-delete-dialog>
            <div className="delete-warning" aria-hidden="true">!</div>
            <h2 id="delete-dialog-title">Confirm deletion</h2>
            <p id="delete-dialog-message" data-delete-message />
            <form method="post" className="delete-dialog-actions">
              <button type="button" className="secondary-action" data-cancel-delete autoFocus>Cancel</button>
              <button type="submit" className="delete-confirm">Delete</button>
            </form>
          </dialog>}
        </main>
        {signedIn && <a className="admin-toast message-toast" href="/admin/enquiries?status=new" data-message-toast hidden>
          <span className="toast-check" aria-hidden="true">✉</span>
          <span role="status" data-message-toast-text />
        </a>}
        {signedIn && <div className="admin-toast is-pending" data-save-progress role="status" hidden>
          <span className="admin-spinner" aria-hidden="true" /> Saving changes…
        </div>}
      </body>
    </html>
  );
}

function renderPage(title, content, signedIn = false, activePath = "", indexable = false) {
  const markup = renderToStaticMarkup(<AdminLayout title={title} signedIn={signedIn} activePath={activePath} indexable={indexable}>{content}</AdminLayout>);
  return markup.startsWith("<!DOCTYPE") ? markup : `<!doctype html>${markup}`;
}

function SaveToast({ children }) {
  return <div className="admin-toast" data-save-toast>
    <span className="toast-check" aria-hidden="true">✓</span>
    <span role="status">{children}</span>
    <button type="button" className="toast-dismiss" aria-label="Dismiss notification" data-dismiss-toast hidden>×</button>
  </div>;
}

function EditorActions({ saveLabel, cancelHref, published }) {
  return <div className="editor-actions">
    {published !== undefined && (
      <label className="checkbox"><input type="checkbox" name="published" value="yes" defaultChecked={published} /> Show on website</label>
    )}
    <button type="submit">{saveLabel}</button>
    <a href={cancelHref}>Cancel</a>
  </div>;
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
    <div className="dashboard-heading">
      <h1>Dashboard</h1>
      <p>Manage website content and messages from one place.</p>
    </div>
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
  </>, true, "/admin");
}

export function assistantHistoryView(exchanges, page, hasNext) {
  return renderPage("Chat History", <>
    <h1>Chat History</h1>
    <section className="panel">
      {exchanges.length ? <div className="table-wrap"><table>
        <thead><tr><th>Conversation</th><th>Question</th><th>Assistant reply</th><th>Received</th></tr></thead>
        <tbody>{exchanges.map((entry, index) => <tr key={index}>
          <td>{entry.conversation_id}</td>
          <td className="message">{entry.question}</td>
          <td className="message">{entry.answer.text}{entry.answer.links.length > 0 && <ul>
            {entry.answer.links.map(({ title, href }, linkIndex) => <li key={linkIndex}>{title} ({href})</li>)}
          </ul>}</td>
          <td>{dateFormat.format(entry.created_at)}</td>
        </tr>)}</tbody>
      </table></div> : <p>No assistant messages on this page.</p>}
    </section>
    {(page > 1 || hasNext) && <nav className="pagination" aria-label="Chat history pages">
      {page > 1 && <a href={`?page=${page - 1}`}>Previous</a>}
      <span>Page {page}</span>
      {hasNext && <a href={`?page=${page + 1}`}>Next</a>}
    </nav>}
  </>, true, "/admin/chats");
}

function BackLink({ href, children, iconLabel }) {
  return <a className={iconLabel ? "back action record-icon" : "back"} href={href} aria-label={iconLabel} title={iconLabel}>
    <span aria-hidden="true">‹</span>
    {children}
  </a>;
}

function RecordActions({ edit, remove, label }) {
  return <div className="record-actions">
    {edit && <a className="action record-icon" href={edit} aria-label={"Edit " + label} title={"Edit " + label}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5 4 4M4 20l4-.8L20 7l-4-4L4.8 16z" /></svg>
    </a>}
    <a className="action record-icon record-delete" href={remove} data-confirm-delete={label} aria-label={"Delete " + label} title={"Delete " + label}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v7m4-7v7" /></svg>
    </a>
  </div>;
}

function ListSearch({ action, label, query, status }) {
  return <form className="list-search" role="search" method="get" action={action}>
    {status && <input type="hidden" name="status" value={status} />}
    <input type="search" name="q" aria-label={label} placeholder={label} maxLength={120} defaultValue={query} />
    <button type="submit">Search</button>
    {query && <a className="search-clear" href={status ? action + "?status=" + status : action}>Clear</a>}
  </form>;
}

export function contentList(section, entries, saved, query = "") {
  const base = "/admin/content/" + section;
  return renderPage(contentSections[section], (
    <section className="panel stack">
      <h1>{contentSections[section]}</h1>
      {saved && <SaveToast>Changes saved.</SaveToast>}
      <div className="list-toolbar">
      <ListSearch action={base} label={section === "about" ? "Search profiles" : "Search " + section} query={query} />
      <a className="action" href={base + "/new"} data-open-editor>{section === "about" ? "Add profile" : section === "services" ? "Add service" : "Add article"}</a>
      </div>
      <template data-editor-template>
        {section === "about" ? <AboutEntryForm entry={{}} /> : <ContentEntryForm section={section} entry={{}} />}
      </template>
      {entries.length ? <div className="table-wrap"><table>
        <thead><tr><th>Title</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>{entries.map((entry) => {
          const url = base + "/entry/" + entry.slug;
          return <tr key={entry.slug}>
            <td><a href={url}>{entry.title}</a></td>
            <td><span className={`badge ${entry.published === false ? "new" : "closed"}`}>{entry.published === false ? "Draft" : "On website"}</span></td>
            <td><RecordActions edit={url + "/edit"} remove={url + "/delete"} label={entry.title} /></td>
          </tr>;
        })}</tbody>
      </table></div> : <p>{query ? "No matching entries." : "No entries yet."}</p>}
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

function ContentEntryForm({ section, entry, existing, error }) {
  const service = section === "services";
  const blocks = (service ? entry.deliverables : entry.sections) || [];
  return (
    <form className="stack" method="post" action={existing ? undefined : "/admin/content/" + section + "/new"} encType={service ? undefined : "multipart/form-data"}>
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
        <EditorActions saveLabel={service ? "Save service" : "Save article"} cancelHref={"/admin/content/" + section} published={entry.published ?? true} />
      </form>
  );
}

export function contentEntryEditor(section, entry = {}, existing = false, error = "") {
  if (section === "about") return aboutEntryEditor(entry, existing, error);
  return renderPage(existing ? "Edit entry" : "Add entry", (
    <section className="panel stack editor">
      <BackLink href={"/admin/content/" + section} iconLabel={section === "services" ? "Back to Services" : undefined}>
        {section !== "services" && <>Back to {contentSections[section]}</>}
      </BackLink>
      <h1>{existing ? "Edit" : "Add"} {section === "services" ? "service" : "article"}</h1>
      {error && <p role="alert" className="notice">{error}</p>}
      <ContentEntryForm section={section} entry={entry} existing={existing} error={error} />
    </section>
  ), true, "/admin/content/" + section);
}

function AboutEntryForm({ entry, existing, error }) {
  return (
    <form className="stack" method="post" action={existing ? undefined : "/admin/content/about/new"} encType="multipart/form-data">
      <div className="form-grid">
        <label>Full name<input name="title" maxLength={100} defaultValue={entry.title} required /></label>
        <label>Role (optional)<input name="role" maxLength={100} defaultValue={entry.role} /></label>
      </div>
      <label>Short bio (optional)<textarea name="bio" rows={4} maxLength={1200} defaultValue={entry.bio} /></label>
      <ImageUploadFields existing={existing} label="Profile photo" />
      <label>LinkedIn profile<input name="linkedin" type="url" maxLength={250} defaultValue={entry.linkedin} required /></label>
      <details className="editor-options" open={error ? true : undefined}>
        <summary>Optional settings</summary>
        <div className="form-grid">
          <label>Public email (optional)<input name="email" type="email" maxLength={254} defaultValue={entry.email} /></label>
          <label>Instagram profile (optional)<input name="instagram" type="url" maxLength={250} placeholder="https://www.instagram.com/name" defaultValue={entry.instagram} /></label>
        </div>
      </details>
      <EditorActions saveLabel="Save profile" cancelHref="/admin/content/about" published={entry.published ?? true} />
    </form>
  );
}

function aboutEntryEditor(entry, existing, error) {
  const heading = existing ? "Edit about profile" : "Add about profile";
  return renderPage(heading, <section className="panel stack editor">
    <BackLink href="/admin/content/about">Back to About Us</BackLink>
    <h1>{heading}</h1>
    {error && <p role="alert" className="notice">{error}</p>}
    <AboutEntryForm entry={entry} existing={existing} error={error} />
  </section>, true, "/admin/content/about");
}

export function contentEntryView(section, entry) {
  const base = "/admin/content/" + section;
  const url = base + "/entry/" + entry.slug;
  return renderPage(entry.title, <section className="panel stack">
    <BackLink href={base} iconLabel={section === "services" ? "Back to Services" : undefined}>
      {section !== "services" && <>Back to {contentSections[section]}</>}
    </BackLink>
    <h1>{entry.title}</h1>
    <dl className="entry-facts">
      <div><dt>Status</dt><dd><span className={`badge ${entry.published === false ? "new" : "closed"}`}>{entry.published === false ? "Draft" : "Published"}</span></dd></div>
      {entry.category && <div><dt>Category</dt><dd>{entry.category}</dd></div>}
      {entry.role && <div><dt>Role</dt><dd>{entry.role}</dd></div>}
      {entry.symbol && <div><dt>Icon</dt><dd>{entry.symbol}</dd></div>}
    </dl>
    {entry.summary && <p className="entry-copy">{entry.summary}</p>}
    {entry.introduction && <p className="entry-copy">{entry.introduction}</p>}
    {!!entry.relatedProjects?.length && <p className="entry-copy">Related projects · {entry.relatedProjects.join(", ")}</p>}
    {entry.bio && <p className="message">{entry.bio}</p>}
    {entry.linkedin && <p><a href={entry.linkedin}>LinkedIn profile</a></p>}
    {(entry.sections || entry.deliverables || []).map(([heading, body], index) => <div key={index}><h2>{heading}</h2><p>{body}</p></div>)}
    <RecordActions edit={url + "/edit"} remove={url + "/delete"} label={entry.title} />
  </section>, true, base);
}

export function confirmContentRemoval(title, message, back, active = back.split("/entry/")[0]) {
  return renderPage(title, <section className="panel stack">
    <h1>{title}</h1>
    <p>{message}</p>
    <form method="post"><button type="submit">Confirm</button></form>
    <a href={back}>Cancel</a>
  </section>, true, active);
}

export function contactEditor(contact, error = "", saved = false) {
  return renderPage("Contact Us", <section className="panel stack editor">
    <BackLink href="/admin">Back to Dashboard</BackLink>
    <h1>Contact Us</h1>
    {saved && <SaveToast>Contact details saved.</SaveToast>}
    {error && <p role="alert" className="notice">{error}</p>}
    <form className="stack" method="post">
      <div className="form-grid">{Object.entries(contactLabels).map(([key, label]) => <label className={key === "address" ? "form-wide" : undefined} key={key}>{label}
        <input name={key} type={key === "email" ? "email" : ["facebook", "instagram", "x"].includes(key) ? "url" : ["phone", "whatsapp"].includes(key) ? "tel" : "text"} maxLength={500} defaultValue={contact[key]} />
      </label>)}</div>
      <EditorActions saveLabel="Save contact details" cancelHref="/admin" />
    </form>
    {Object.values(contact).some(Boolean) && <RecordActions remove="/admin/content/contact/clear" label="contact details" />}
  </section>, true, "/admin/content/contact");
}

export function loginView(error = "") {
  return renderPage("Sign in", (
    <section className="panel login">
      <h1>Admin sign in</h1>
      <p className="login-intro">Sign in to manage the Soft Hill website.</p>
      {error && <p role="alert" className="notice">{error}</p>}
      <form className="stack" method="post" action="/admin/login">
        <label>Username<input name="username" autoComplete="username" required maxLength={80} /></label>
        <label>Password<input name="password" type="password" autoComplete="current-password" required maxLength={256} /></label>
        <button type="submit">Sign in</button>
      </form>
    </section>
  ), false, "", !error);
}

export function inboxView({ enquiries, hasNext, status, page, query = "", deleted = false }) {
  const filters = Object.entries({ all: "All messages", ...statuses });
  const messageHref = (filter, number) => "/admin/enquiries?" + new URLSearchParams({ status: filter, page: number, ...(query && { q: query }) });

  return renderPage("Messages", (
    <>
      <h1>Messages</h1>
      {deleted && <SaveToast>Message deleted.</SaveToast>}
      <nav className="filters" aria-label="Filter enquiries">
        {filters.map(([key, label]) => (
          <a key={key} href={messageHref(key, 1)} aria-current={key === status ? "page" : undefined}>{label}</a>
        ))}
      </nav>
      <section className="panel stack">
        <ListSearch action="/admin/enquiries" label="Search messages" query={query} status={status} />
        {enquiries.length > 0 ? (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Name</th><th>Email</th><th>Status</th><th>Received</th><th>Actions</th></tr></thead>
              <tbody>
                {enquiries.map(({ id, name, email, status: state, created_at: created }) => (
                  <tr key={id}>
                    <td><a href={`/admin/enquiries/${id}`}>{name}</a></td>
                    <td>{email}</td>
                    <td><span className={`badge ${state}`}>{statuses[state]}</span></td>
                    <td>{dateFormat.format(created)}</td>
                    <td><RecordActions edit={`/admin/enquiries/${id}#message-status`} remove={`/admin/enquiries/${id}/delete`} label={name} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p>{query ? "No matching messages." : "No messages in this view."}</p>}
      </section>
      {(page > 1 || hasNext) && (
        <nav className="pagination" aria-label="Enquiry pages">
          {page > 1 && <a href={messageHref(status, page - 1)}>Previous</a>}
          <span>Page {page}</span>
          {hasNext && <a href={messageHref(status, page + 1)}>Next</a>}
        </nav>
      )}
    </>
  ), true, "/admin/enquiries");
}

export function enquiryView(enquiry, saved = false) {
  const { id, name, email, phone, message, status, created_at: created } = enquiry;
  return renderPage(name, (
    <>
      <BackLink href="/admin/enquiries">All messages</BackLink>
      <h1>{name}</h1>
      {saved && <SaveToast>Message status saved.</SaveToast>}
      <div className="detail">
        <section className="panel"><h2>Message</h2><p className="message">{message}</p></section>
        <aside className="panel stack">
          <dl>
            <dt>Received</dt><dd>{dateFormat.format(created)}</dd>
            <dt>Email</dt><dd><a href={`mailto:${email}`}>{email}</a></dd>
            <dt>Phone</dt><dd><a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a></dd>
          </dl>
          <form id="message-status" className="stack" method="post" action={`/admin/enquiries/${id}/status`}>
            <label>
              Status
              <select name="status" defaultValue={status}>
                {Object.entries(statuses).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
              </select>
            </label>
            <EditorActions saveLabel="Save status" cancelHref="/admin/enquiries" />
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
      <BackLink href="/admin">Back to admin</BackLink>
    </section>
  ));
}

export function projectsView(projects, saved = false, query = "", deleted = false) {
  return renderPage("Projects", (
    <>
      {saved && <SaveToast>Project saved.</SaveToast>}
      {deleted && <SaveToast>Project deleted.</SaveToast>}
      <h1>Projects</h1>
      <div className="list-toolbar">
        <ListSearch action="/admin/projects" label="Search projects" query={query} />
        <a className="action" href="/admin/projects/new" data-open-editor>Add project</a>
        <template data-editor-template><ProjectForm /></template>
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
                    <td><RecordActions edit={`/admin/projects/${encodeURIComponent(project.slug)}/edit`} remove={`/admin/projects/${encodeURIComponent(project.slug)}/delete`} label={project.title} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p>{query ? "No matching projects." : "No projects have been added yet."}</p>}
      </section>
    </>
  ), true, "/admin/projects");
}

function ProjectForm({ project, error }) {
  const action = project?.slug ? `/admin/projects/${encodeURIComponent(project.slug)}/edit` : "/admin/projects/new";
  return (
    <form className="stack" method="post" action={action} encType="multipart/form-data">
        {error && <p role="alert" className="notice">{error}</p>}
        <div className="form-grid">
          <label>Title<input name="title" required maxLength={100} defaultValue={project?.title} /></label>
          <label>Category<input name="category" required maxLength={80} defaultValue={project?.category} /></label>
        </div>
        <label>Summary<textarea name="summary" rows={2} required maxLength={350} defaultValue={project?.summary} /></label>
        <div className="form-grid">
          <label>Challenge<textarea name="challenge" rows={3} required maxLength={2000} defaultValue={project?.challenge} /></label>
          <label>Approach<textarea name="approach" rows={3} required maxLength={2000} defaultValue={project?.approach} /></label>
        </div>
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
        <EditorActions saveLabel="Save project" cancelHref="/admin/projects" published={project?.published ?? true} />
      </form>
  );
}

export function projectEditor(project = null, error = "", saved = false) {
  const title = project?.slug ? "Edit project" : "New project";
  return renderPage(title, (
    <section className="panel stack editor">
      <BackLink href="/admin/projects">Back to Projects</BackLink>
      <h1>{title}</h1>
      {saved && <SaveToast>Project saved.</SaveToast>}
      <ProjectForm project={project} error={error} />
    </section>
  ), true, "/admin/projects");
}
