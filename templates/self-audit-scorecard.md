# SME cybersecurity self-audit scorecard

Use the six functions of the NIST Cybersecurity Framework (CSF) 2.0 as your lens. Answer for your whole organization. Write down the evidence and the owner for every answer you give.

**Scoring:** Yes = 2 · Partly = 1 · No or unknown = 0. Total possible = 24.

**CIS Controls v8.1 crosswalk:** each question lists the CIS Controls v8.1 IG1 safeguards it covers. IG1 (Implementation Group 1) is the basic set of 56 safeguards that CIS says every organization should apply first. Answer once, then keep the same evidence for both frameworks. Safeguard names are at the end of this scorecard.

> This is a self-assessment, not a certification. A low score is a starting point, not a verdict.

## 1. Govern — set direction, roles and supplier oversight

| # | Question | CIS v8.1 IG1 | Yes (2) | Partly (1) | No (0) |
| --- | --- | --- | --- | --- | --- |
| 1 | Does one named person own cybersecurity, with a written policy approved by leadership? | 14.1, 17.1 | | | |
| 2 | Have you reviewed the cyber risks of key suppliers and business-critical systems in the last 12 months? | 15.1 | | | |

## 2. Identify — know your assets, data, services and exposure

| # | Question | CIS v8.1 IG1 | Yes (2) | Partly (1) | No (0) |
| --- | --- | --- | --- | --- | --- |
| 3 | Do you keep a current list of hardware, software, cloud services and the data each one holds? | 1.1, 2.1, 3.2 | | | |
| 4 | Do you know which assets are reachable from the internet and who can administer them? | 1.1, 5.1, 5.4 | | | |

## 3. Protect — put guardrails on access, configuration and change

| # | Question | CIS v8.1 IG1 | Yes (2) | Partly (1) | No (0) |
| --- | --- | --- | --- | --- | --- |
| 5 | Is multifactor authentication (MFA) enforced on email, remote access and every admin account? | 6.3, 6.4, 6.5 | | | |
| 6 | Is there a named owner and a monthly routine for critical patches and secure configuration? | 4.1, 7.1, 7.3, 7.4, 12.1 | | | |

## 4. Detect — collect the right signals and find the unusual

| # | Question | CIS v8.1 IG1 | Yes (2) | Partly (1) | No (0) |
| --- | --- | --- | --- | --- | --- |
| 7 | Are logs from endpoints, servers, firewalls and identity systems collected in one place? | 8.1, 8.2, 8.3 | | | |
| 8 | Is at least one alert tested for suspicious admin, malware or network behavior? | 10.1, 10.2 | | | |

## 5. Respond — turn an alert into clear, practiced action

| # | Question | CIS v8.1 IG1 | Yes (2) | Partly (1) | No (0) |
| --- | --- | --- | --- | --- | --- |
| 9 | Is there a written incident plan with roles, contacts and an offline copy? | 17.1, 17.2, 17.3 | | | |
| 10 | Can someone isolate a host, preserve evidence and reach a decision without the network? | 4.4, 8.3, 17.1, 17.2 | | | |

## 6. Recover — restore services and learn from the event

| # | Question | CIS v8.1 IG1 | Yes (2) | Partly (1) | No (0) |
| --- | --- | --- | --- | --- | --- |
| 11 | Are backups kept separate from the network and offline, and was a restore tested in the last 6 months? | 11.1, 11.2, 11.3, 11.4 | | | |
| 12 | Are recovery time and acceptable data loss written down for critical systems? | 3.1, 11.1 | | | |

## Score

| Function | Score (0–4) | CIS v8.1 IG1 safeguards covered | Evidence or gap | Owner | Target date |
| --- | --- | --- | --- | --- | --- |
| Govern | | 14.1, 15.1, 17.1 | | | |
| Identify | | 1.1, 2.1, 3.2, 5.1, 5.4 | | | |
| Protect | | 4.1, 6.3, 6.4, 6.5, 7.1, 7.3, 7.4, 12.1 | | | |
| Detect | | 8.1, 8.2, 8.3, 10.1, 10.2 | | | |
| Respond | | 4.4, 8.3, 17.1, 17.2, 17.3 | | | |
| Recover | | 3.1, 11.1, 11.2, 11.3, 11.4 | | | |
| **Total** | **/ 24** | | | | |

## Read your score

| Total | Starting point | Next move |
| --- | --- | --- |
| 0–8 | Foundation first | Start with ownership, asset inventory, MFA and tested backups. Do not buy sensors yet. Fix the lowest-scoring function. |
| 9–16 | Gaps are visible | Pick the two lowest-scoring functions. Fix those before adding more tools. |
| 17–20 | The routine is forming | Test it: run a tabletop, restore a backup and validate one alert end to end. |
| 21–24 | Prove and improve | Keep the rhythm. Test detections, review suppliers and exercise recovery each quarter. |

## One thing to do next

- **Govern:** Name an owner and write a one-page policy this week.
- **Identify:** Export a list of every device, service and internet-facing asset you can find.
- **Protect:** Turn on MFA for email, remote access and admin accounts, then patch the most exposed systems.
- **Detect:** Send endpoint, firewall and identity logs to one place and review them twice a week.
- **Respond:** Write a one-page incident card with roles, contacts and the first three actions.
- **Recover:** Test one restore from an offline backup and record how long it took.

## CIS Controls v8.1 IG1 safeguard key

Some questions ask for more than IG1 requires. Where they do, only the closest IG1 safeguards are listed. Testing a restore (11.5), central log collection (8.9), central alerting (13.1) and a written incident response process (17.4) are IG2. Keep those actions; they are good practice.

| Safeguard | Name |
| --- | --- |
| 1.1 | Establish and Maintain Detailed Enterprise Asset Inventory |
| 2.1 | Establish and Maintain a Software Inventory |
| 3.1 | Establish and Maintain a Data Management Process |
| 3.2 | Establish and Maintain a Data Inventory |
| 4.1 | Establish and Maintain a Secure Configuration Process |
| 4.4 | Implement and Manage a Firewall on Servers |
| 5.1 | Establish and Maintain an Inventory of Accounts |
| 5.4 | Restrict Administrator Privileges to Dedicated Administrator Accounts |
| 6.3 | Require MFA for Externally-Exposed Applications |
| 6.4 | Require MFA for Remote Network Access |
| 6.5 | Require MFA for Administrative Access |
| 7.1 | Establish and Maintain a Vulnerability Management Process |
| 7.3 | Perform Automated Operating System Patch Management |
| 7.4 | Perform Automated Application Patch Management |
| 8.1 | Establish and Maintain an Audit Log Management Process |
| 8.2 | Collect Audit Logs |
| 8.3 | Ensure Adequate Audit Log Storage |
| 10.1 | Deploy and Maintain Anti-Malware Software |
| 10.2 | Configure Automatic Anti-Malware Signature Updates |
| 11.1 | Establish and Maintain a Data Recovery Process |
| 11.2 | Perform Automated Backups |
| 11.3 | Protect Recovery Data |
| 11.4 | Establish and Maintain an Isolated Instance of Recovery Data |
| 12.1 | Ensure Network Infrastructure is Up-to-Date |
| 14.1 | Establish and Maintain a Security Awareness Program |
| 15.1 | Establish and Maintain an Inventory of Service Providers |
| 17.1 | Designate Personnel to Manage Incident Handling |
| 17.2 | Establish and Maintain Contact Information for Reporting Security Incidents |
| 17.3 | Establish and Maintain an Enterprise Process for Reporting Incidents |

---

Sources: [NIST CSF 2.0](https://www.nist.gov/cyberframework) · [NIST SP 1300 Small Business Quick-Start Guide](https://doi.org/10.6028/NIST.SP.1300) · [CIS Controls v8.1](https://www.cisecurity.org/controls/v8-1) · [CIS Controls Navigator v8.1](https://www.cisecurity.org/controls/cis-controls-navigator)
