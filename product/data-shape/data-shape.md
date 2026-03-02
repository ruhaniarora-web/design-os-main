# Data Shape

## Entities

### Startup
The central record in CORE. Represents a single company that has entered IA's pipeline through any intake channel. Holds all product details, founder information, and serves as the anchor for every interaction, evaluation, and stage transition.

### User
A person who operates within CORE. Every user has exactly one role — EIR, Thesis Owner, Program Manager, Investment Analyst, Scout, or Admin — which determines what they can see and act on.

### InvestmentThesis
A configured investment vertical representing a domain or sector that IA invests in. Each thesis has one Thesis Owner, a roster of assigned EIRs, and its own pipeline view with health metrics.

### Program
A structured cohort or batch run by IA. Programs have defined intake windows, capacity limits, and a Program Manager who monitors fill rates and application sources across theses.

### Application
The intake record created when a startup enters CORE through any channel — direct application, scout submission, referral, program application, or manual entry. Captures the source channel, referring entity, and timestamp. Linked one-to-one with a Startup record.

### StageTransition
An immutable audit record created every time a startup moves between pipeline stages. Captures who triggered the move, when, the reason provided, and any approval that was required.

### Note
A timestamped entry attached to a startup by an EIR, TO, or Analyst. Covers call summaries, evaluation memos, research findings, and general observations.

### Document
A file attached to a startup record — pitch decks, financial models, research reports, term sheets, or any supporting material uploaded by any role.

### AIThesis
The auto-generated investment thesis produced by the AI Thesis Engine when a startup is ingested. Contains the opportunity narrative, competitor landscape, market sizing estimate, founder signal score, and red flags. Always visible as the baseline on the Startup View Page.

### Mentor
A member of IA's mentor network who can be matched with startups during the Mentor Alignment stage. Tracks domain expertise, availability, and meeting history.

### MentorMeeting
A logged interaction between a mentor and a startup, capturing the date, summary, and fit assessment.

### Scout
A user participating in the Scout Programme with a virtual credit wallet. Can be an internal IA team member or, in phase two, an external invitee.

### ScoutSubmission
A record linking a scout to a startup they sourced, including the credit amount allocated as a conviction signal and the submission timestamp.

### Reward
A financial outcome triggered when a scout-submitted startup reaches funded status. Tracks the upfront cash reward and the long-term profit share allocation.

### InvestorCoordination
A record tracking investor discussions, term sheet interest, and funding progress for startups that have reached the Investor Coordination stage.

## Relationships

- Startup has one Application
- Application belongs to Startup
- Startup belongs to one InvestmentThesis
- InvestmentThesis has many Startups
- InvestmentThesis has one User as Thesis Owner
- InvestmentThesis has many Users as EIRs
- Startup has many StageTransitions
- StageTransition belongs to Startup
- StageTransition belongs to User (triggered by)
- Startup has many Notes
- Note belongs to Startup and User
- Startup has many Documents
- Document belongs to Startup and User
- Startup has one AIThesis
- AIThesis belongs to Startup
- Startup has many MentorMeetings
- MentorMeeting belongs to Startup and Mentor
- Startup has many ScoutSubmissions
- ScoutSubmission belongs to Startup and Scout
- Scout has many ScoutSubmissions
- Scout has many Rewards
- Reward belongs to ScoutSubmission
- Startup has many InvestorCoordinations
- Program has many Applications
- Application optionally belongs to Program
- User belongs to one or more Programs (as Program Manager)
