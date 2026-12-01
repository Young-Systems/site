export const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));

export function renderInquiryEmail(data) {
  const text = value => escapeHtml(value || 'Not specified');
  const replyUrl = `mailto:${encodeURIComponent(data.email)}?subject=${encodeURIComponent(`Re: Project inquiry: ${data.projectType}`)}`;
  const rows = entries => entries.map(([label, value]) => `<tr><th scope="row" width="35%" align="left" valign="top" style="padding:13px 12px 13px 0;border-bottom:1px solid #25364b;color:#9fb3c7;font-size:14px;line-height:1.6;font-weight:normal;">${label}</th><td valign="top" style="padding:13px 0;border-bottom:1px solid #25364b;color:#f2f6fc;font-size:16px;line-height:1.6;overflow-wrap:anywhere;word-wrap:break-word;word-break:break-word;">${text(value)}</td></tr>`).join('');
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark"><title>New project inquiry | Young Systems</title></head>
<body bgcolor="#090e16" style="margin:0;padding:0;background-color:#090e16;color:#f2f6fc;font-family:Arial,Helvetica,sans-serif;">
<div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;">New inquiry from ${text(data.organization)} about ${text(data.projectType)}.</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#090e16" style="width:100%;background-color:#090e16;"><tr><td align="center" style="padding:28px 12px;">
<table role="presentation" width="640" cellspacing="0" cellpadding="0" border="0" bgcolor="#101a28" style="width:100%;max-width:640px;border:1px solid #2a4057;border-radius:14px;background-color:#101a28;">
<tr><td bgcolor="#142b3f" style="padding:28px 24px;background-color:#142b3f;border-top:4px solid #007cc4;border-radius:14px 14px 0 0;">
<a href="https://young-systems.com/" style="color:#f2f6fc;text-decoration:none;"><img src="https://young-systems.com/images/brand/banner-logo.png" alt="YOUNG SYSTEMS" width="190" border="0" style="display:block;width:190px;max-width:100%;height:auto;color:#f2f6fc;font-size:18px;font-weight:bold;"></a>
<p style="margin:20px 0 10px;color:#8ed5ff;font-size:14px;line-height:1.6;letter-spacing:1.5px;">INFRASTRUCTURE ENGINEERING</p>
<h1 style="margin:0;color:#ffffff;font-size:30px;line-height:1.25;font-weight:bold;">New project inquiry.</h1>
<p style="margin:12px 0 0;color:#b8c8d9;font-size:16px;line-height:1.7;">A new conversation, ready for your review.</p>
</td></tr>
<tr><td style="padding:28px 24px 8px;">
<p style="margin:0 0 8px;color:#8ed5ff;font-size:14px;line-height:1.6;letter-spacing:1.2px;">THE ORGANIZATION</p>
<h2 style="margin:0 0 16px;color:#f2f6fc;font-size:24px;line-height:1.4;overflow-wrap:anywhere;word-break:break-word;">${text(data.organization)}</h2>
<table width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;table-layout:fixed;border-collapse:collapse;">${rows([['Name', data.name], ['Email', data.email], ['Organization type', data.organizationType]])}</table>
</td></tr>
<tr><td style="padding:24px 24px 8px;">
<p style="margin:0 0 8px;color:#8ed5ff;font-size:14px;line-height:1.6;letter-spacing:1.2px;">THE PROJECT</p>
<table width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;table-layout:fixed;border-collapse:collapse;">${rows([['Project type', data.projectType], ['Target timeline', data.timeline]])}</table>
<h2 style="margin:24px 0 12px;color:#f2f6fc;font-size:20px;line-height:1.4;">What they have in mind.</h2>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;table-layout:fixed;"><tr><td bgcolor="#142b3f" style="padding:20px;background-color:#142b3f;border-left:3px solid #72c7f3;border-radius:0 8px 8px 0;color:#d6e2ee;font-size:16px;line-height:1.8;overflow-wrap:anywhere;word-wrap:break-word;word-break:break-word;">${text(data.details).replace(/\r\n|\r|\n/g,'<br />')}</td></tr></table>
</td></tr>
<tr><td style="padding:24px;">
<table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr><td bgcolor="#066ba5" align="center" style="background-color:#066ba5;border:1px solid #228ac5;border-radius:6px;mso-padding-alt:15px 22px;"><a href="${escapeHtml(replyUrl)}" style="display:inline-block;padding:15px 22px;color:#ffffff;font-size:16px;line-height:1.4;font-weight:bold;text-decoration:none;">Reply to inquiry</a></td></tr></table>
<p style="margin:16px 0 0;color:#aabed0;font-size:14px;line-height:1.7;">You can also reply directly to this email. The visitor agreed to be contacted about this inquiry.</p>
</td></tr>
<tr><td bgcolor="#0d1622" style="padding:20px 24px;background-color:#0d1622;border-top:1px solid #25364b;border-radius:0 0 14px 14px;color:#9fb3c7;font-size:14px;line-height:1.7;">Submitted through the Young Systems project inquiry form.<br /><a href="https://young-systems.com/" style="color:#8ed5ff;text-decoration:underline;">young-systems.com</a></td></tr>
</table></td></tr></table></body></html>`;
}
