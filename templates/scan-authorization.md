# Scan authorization and scope note

> **Template only — not legal advice.** Complete every section, have the authorized signatory approve it, and keep the signed copy with the scan report. When in doubt, leave the asset out of scope.

## 1. Request details

| Field | Entry |
| --- | --- |
| Request date | |
| Requested by (name, role, email) | |
| Authorized signatory (name, role) | |
| Scan performed by (internal team or supplier) | |
| Supplier contact and insurance details (if external) | |
| Related change or ticket number | |
| Report delivered to | |

## 2. Scope

List every asset in scope. Be specific. Use one row per asset or range.

| In scope: domain, IP, CIDR, hostname or cloud account | Owner | Environment (prod / test) | Notes |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |

**Explicitly out of scope** (include a reason and an owner for each):

| Asset or range | Reason for exclusion | Owner |
| --- | --- | --- |
| | | |
| | | |

Out of scope by default:

- Any domain, IP range, cloud account or service not listed above.
- Third-party or supplier-hosted systems, unless their owner has given separate written permission.
- Operational technology, medical devices, payment terminals and other fragile systems, unless specifically listed and agreed.
- Social engineering, phishing, physical access, password cracking against live accounts, denial-of-service and destructive tests.

## 3. Time window

| Field | Entry |
| --- | --- |
| Start (date, time, timezone) | |
| End (date, time, timezone) | |
| Blackout or change-freeze windows | |
| On-call contact during the scan | |

## 4. Scan profile and source

- Scan type (discovery / vulnerability / configuration / web application / container / other):
- Tools and versions:
- Scan source IP address(es) or host:
- Authentication or credentials supplied (if any). Use a dedicated, least-privilege account; never a shared admin password.
- Expected load and rate limits:
- Safe-check or non-destructive mode enabled? (Yes / No — explain any exception)

## 5. Contacts and escalation

| Role | Name | Phone | Email |
| --- | --- | --- | --- |
| Business owner | | | |
| Technical owner | | | |
| Security contact | | | |
| Emergency stop contact | | | |

## 6. Rules of engagement

- Scanning is limited to the scope and window above.
- Stop immediately if a critical service becomes unavailable, a safety issue appears, or unexpected sensitive data is exposed.
- Do not exfiltrate business or personal data. Record only what is needed to prove the finding.
- Do not test denial-of-service, destructive payloads, physical access or social engineering.
- Limit credential use to the supplied least-privilege account. Do not pivot to systems outside scope.
- Report a suspected active compromise to the security contact immediately. Do not keep probing.
- Handle all output as confidential. Store it on approved systems, restrict access, and delete it by the agreed date.

## 7. Data handling and retention

| Field | Entry |
| --- | --- |
| Storage location | |
| Who can access raw output | |
| Retention period | |
| Deletion date and owner | |
| Incident or report distribution list | |

## 8. Emergency stop

- Trigger conditions:
- Who can order a stop:
- How to order a stop (phone, chat, ticket):
- How the scanner is stopped:
- What is checked before work resumes:

## 9. Approval

By signing below, the authorized signatory confirms that they own or are authorized to approve testing of every asset in scope, and that the scanner team may perform the agreed activities during the stated window.

| | Name | Role | Signature | Date |
| --- | --- | --- | --- | --- |
| Requester | | | | |
| Authorized signatory | | | | |
| Scan lead | | | | |

---

**After the scan**

- [ ] Confirm the scan completed within scope and window.
- [ ] Triage findings with asset owners and record accepted risks.
- [ ] Assign an owner and due date to each fix.
- [ ] Delete raw data by the agreed date, unless an incident or legal hold requires retention.
- [ ] Keep this signed scope note with the final report.
