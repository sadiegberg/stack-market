// The catalog. One tool per line, fields split by |
// id | name | box colour | icon slug | aisles | jobs | site | B2B fit 1-3 | B2C fit 1-3 | sizes (s,m,l) | cost 1-4 | way in | setup 1-3 | what it does | why for B2B | why for B2C | watch for
// Way in: F free plan, T free trial, U pay as you go, Q talk to sales
const TOOLS = `
profound|Profound|#1b1b1f||marketing|AI search visibility|tryprofound.com|3|2|ml|4|Q|2|Shows how AI assistants describe and cite your brand|Buyers now shortlist vendors by asking an assistant, so you see whether you make the list|Useful once shoppers ask assistants for product picks in your category|Built for teams that can act on content gaps every week
clickhouse|ClickHouse|#ffcc01|clickhouse|developers,marketing|Analytics|clickhouse.com|3|3|ml|2|T|3|Very fast database for event and campaign data|Joins product usage to pipeline without waiting on slow reports|Handles clickstream volume from large consumer audiences|You need an engineer; it is a database, not a dashboard
hubspot|HubSpot|#ff5c35|hubspot|marketing,sales|CRM,Email|hubspot.com|3|2|sml|3|F|2|CRM with email, forms, ads and landing pages attached|Marketing and sales share one record from first visit to closed deal|Works for considered purchases, less so for high-volume retail|Costs climb as contacts and seats grow
klaviyo|Klaviyo|#232426||marketing,sales|Email,Text messaging|klaviyo.com|1|3|sml|2|F|1|Email and text messages driven by store data|Little to gain unless you sell through an online store|Abandoned cart, win-back and repeat-order flows work from store data|Price follows the number of active profiles
semrush|Semrush|#ff642d|semrush|marketing|SEO|semrush.com|3|3|sml|3|F|1|Keyword, competitor and site audit research|Finds the low-volume, high-intent terms buyers search|Maps category and product terms at scale|The number of tools is a lot for an occasional user
customerio|Customer.io|#00262b||marketing|Email,Text messaging|customer.io|3|3|sm|2|T|2|Messages triggered by what people do in your product|Strong for software onboarding and trial nudges|Good for apps with frequent use and clear events|Needs clean event data from your developers
braze|Braze|#801ed7||marketing|Email,Text messaging|braze.com|1|3|l|4|Q|3|Push, email and in-app messages for large audiences|More than most account-based teams need|Made for consumer apps messaging millions of people|Plan for a real implementation project
webflow|Webflow|#146ef5|webflow|marketing,design|Website|webflow.com|3|2|sml|2|F|2|Visual website builder with a content system|Marketing ships landing pages without a developer queue|Good for brand sites; big stores usually go elsewhere|Takes time to learn if you do not know CSS ideas
canva|Canva|#eee9ff||marketing,design|Creative|canva.com|2|3|sml|1|F|1|Quick graphics, video and decks from templates|Keeps sales and social material on brand|Turns out social posts and promos quickly|Not a tool for interface or product design
ga|Google Analytics|#e37400|googleanalytics|marketing|Analytics|marketingplatform.google.com|2|3|sml|1|F|2|Website and app traffic reporting|Covers traffic; pair it with a CRM to see revenue|Ties ads and store traffic together at no cost to start|Reports take setup before they answer real questions
salesforce|Salesforce|#0d9dda|salesforce|sales|CRM|salesforce.com|3|2|ml|4|T|3|Deeply customizable CRM|Handles complex deals, territories and approvals|Used by large consumer brands with service teams|Budget for an administrator
attio|Attio|#eceef1||sales|CRM|attio.com|3|1|sm|2|F|1|Flexible modern CRM that fills in contact data|Fast to shape around a young sales process|Built around accounts, not shoppers|Younger ecosystem than the large CRMs
clay|Clay|#f4f1ea||sales,marketing|Prospecting|clay.com|3|1|sml|3|F|2|Builds and enriches lead lists from many data sources|Lets a small team research accounts at scale|Consumer data is not what it is for|Credits go quickly without a plan
apollo|Apollo|#ebf212||sales|Prospecting|apollo.io|3|1|sm|2|F|1|Contact database with outreach built in|Find a buyer and email them from one place|Focused on business contacts|Verify contacts before large sends
gong|Gong|#8039df||sales|Call coaching|gong.io|3|1|ml|4|Q|2|Records and analyzes sales calls|Shows why deals stall and what top sellers say|Only pays off with long, spoken sales cycles|Get call-recording consent rules right first
pipedrive|Pipedrive|#017737||sales|CRM|pipedrive.com|3|2|sm|2|T|1|Simple pipeline-first CRM|A small team can be running in an afternoon|Fine for services sold one customer at a time|You may outgrow its reporting
calendly|Calendly|#006bff||sales|Scheduling|calendly.com|3|2|sml|1|F|1|Lets people book time with you from a link|Turns a website visit into a booked demo without email back and forth|Handy for consultations and appointments|Add routing questions or anyone can fill your calendar
docusign|Docusign|#f3f1fb||sales,operations|Contracts and signatures|docusign.com|3|2|sml|2|T|1|Electronic signatures and agreement tracking|Gets contracts signed the same day and keeps the audit trail|Good for rentals, services and financed purchases|Plans limit how many envelopes you can send
linkedin|LinkedIn Sales Navigator|#0a66c2||sales|Prospecting|business.linkedin.com|3|1|sml|3|T|1|Finds buyers and tracks job changes on LinkedIn|The best view of who works where and who just moved|Little use unless you sell through partners|Contact details mostly need a second tool
zohocrm|Zoho CRM|#f1f5f9||sales|CRM|zoho.com|3|2|sml|1|F|2|Low-cost CRM in a large suite of business apps|Broad features for the price, with room to automate|Handles walk-in, phone and web leads in one list|Takes time to set up well because there are so many options
mondaycrm|monday CRM|#00d1d1||sales,operations|CRM|monday.com|3|2|sm|2|T|1|Visual sales pipeline built on shared boards|Sales and delivery teams can work from the same boards|Fits service businesses that quote and then deliver|Seats are sold in blocks
zoominfo|ZoomInfo|#ea1b15||sales,marketing|Prospecting|zoominfo.com|3|1|ml|4|Q|2|Large business contact and company database|Deep company data and buying signals for outbound teams|Not built for reaching consumers|Annual contracts; watch the renewal date
outreach|Outreach|#f0efff||sales|Outreach sequences|outreach.io|3|1|ml|4|Q|3|Runs and measures sales emails, calls and follow-ups|Keeps a large sales team on one process|Built for sales reps, not shoppers|Needs someone to own it day to day
salesloft|Salesloft|#5de27e||sales|Outreach sequences,Call coaching|salesloft.com|3|1|ml|4|Q|2|Guides reps through outreach, calls and deals|Tells each rep what to do next, by deal|Built around account selling|Overlaps with Gong and Outreach, so pick one core tool
close|Close|#f7f7f5||sales|CRM,Outreach sequences|close.com|3|2|sm|2|T|1|CRM with calling, texting and email built in|Suits small teams that sell mostly by phone|Works for high-touch services sold by phone|Less suited to complex account structures
lusha|Lusha|#f1ecff||sales|Prospecting|lusha.com|3|1|sm|2|F|1|Finds direct phone numbers and work emails|Quick lookups while browsing a prospect|Business contacts only|Check your privacy rules before cold calling
instantly|Instantly|#0081ff||sales|Outreach sequences|instantly.ai|3|1|sm|2|T|1|Sends cold email at volume with inbox warm-up|Lets a small team test many messages quickly|Cold email to consumers is restricted in many places|Poor targeting will hurt your sending reputation
lemlist|lemlist|#316bff||sales|Outreach sequences,Prospecting|lemlist.com|3|1|sm|2|T|1|Personalized outreach by email, LinkedIn and calls|Good for small, carefully chosen lists|Not intended for consumer lists|Costs rise with each sender
pandadoc|PandaDoc|#248567||sales|Contracts and signatures|pandadoc.com|3|2|sm|2|T|1|Builds, sends and signs quotes and proposals|See when a buyer opens the proposal and what they read|Works for events, home services and custom orders|Build good templates first or it saves little time
gorgias|Gorgias|#000000||sales|Customer support|gorgias.com|1|3|sm|2|T|1|Support inbox for online stores that also drives sales|Little to gain without an online store|Answers order questions and suggests products in chat|Billing follows ticket volume, so holidays cost more
shopify|Shopify|#5e8e3e|shopify|sales|Storefront|shopify.com|2|3|sml|2|T|1|Online store, checkout and point of sale|Supports wholesale, though it starts from retail|The quickest route to selling online and in person|App subscriptions add up
square|Square|#111111|square|sales,finance|Storefront,Payments|squareup.com|1|3|sm|1|F|1|Card readers, point of sale and invoices|Invoicing works, but account features are light|Take payment at a counter, market or salon the same week|Compare processing rates as volume grows
ramp|Ramp|#e4f222||finance|Spend and cards,Bill pay|ramp.com|3|2|sml|1|F|1|Corporate cards, expenses and bill pay|Controls software and travel spend before it happens|Tracks ad and inventory spend; customer payments sit elsewhere|Check eligibility if you are very early
rho|Rho|#151716||finance|Banking,Spend and cards,Bill pay|rho.co|3|2|sm|1|F|1|Business banking, cards and bill pay together|One login for cash, cards and vendor payments|Works for young brands without retail cash deposits|Check it covers every country you pay into
rippling|Rippling|#7a005d||finance,it,operations|Payroll and HR,Device management|rippling.com|3|3|sml|3|Q|2|Payroll, HR and employee devices in one record|New hires get pay, apps and a laptop in one flow|Handles hourly and salaried staff together|Priced by module, so list what you need first
stripe|Stripe|#635bff|stripe|finance,developers|Payments|stripe.com|3|3|sml|2|U|2|Online payments, subscriptions and invoicing|Recurring billing and invoices for software companies|Checkout with cards and wallets shoppers already use|Fees scale with sales; model them first
quickbooks|QuickBooks|#2ca01c|quickbooks|finance|Accounting|quickbooks.intuit.com|3|3|sm|2|T|1|Everyday bookkeeping and tax-ready reports|Nearly every accountant already knows it|Connects to common stores and card readers|Gets tight with several entities
netsuite|NetSuite|#36677d||finance|Accounting|netsuite.com|3|3|ml|4|Q|3|Accounting, inventory and orders for larger companies|Multi-entity books and revenue recognition|Ties stock and orders to the ledger|Implementation takes months, not days
bill|BILL|#fdeee7||finance|Bill pay|bill.com|3|1|sm|2|T|1|Approves and pays vendor invoices|Routes approvals and syncs to your books|Helpful only if you pay many suppliers|Overlaps with bill pay in card platforms
mercury|Mercury|#5266eb||finance|Banking|mercury.com|3|2|sm|1|F|1|Online business banking for startups|Clean accounts and permissions for founders|Fine for online brands; not for cash deposits|Banking is provided through partner banks
cloudflare|Cloudflare|#f38020|cloudflare|it,developers|Network,Hosting|cloudflare.com|3|3|sml|2|F|2|Protects and speeds up sites and networks|Replaces the old VPN with per-app access|Absorbs traffic spikes and attacks on launch days|Changing DNS needs a careful plan
okta|Okta|#191919|okta|it|Identity|okta.com|3|2|ml|3|T|2|Single sign-on and account control|Customers will ask for this in security reviews|Useful for staff; customer login is a separate product|Small teams may not need it yet
onepassword|1Password|#1a6bff|1password|it|Passwords|1password.com|3|3|sml|1|T|1|Shared password vaults for teams|Closes the easiest security gap in a day|Keeps store and social logins off sticky notes|Works only if everyone actually uses it
jamf|Jamf|#4b5a78||it|Device management|jamf.com|3|2|ml|2|T|2|Manages Macs, iPhones and iPads|Ships laptops that set themselves up|Good for store iPads and shared devices|Apple only
datadog|Datadog|#632ca6|datadog|it,developers|Monitoring|datadoghq.com|3|3|ml|4|F|2|Watches servers, apps and logs|Helps you prove uptime to business customers|Spots slow checkouts before shoppers complain|Set usage alerts; bills can surprise you
crowdstrike|CrowdStrike|#f5f1f1||it|Endpoint security|crowdstrike.com|3|3|ml|3|T|2|Detects attacks on laptops and servers|Answers a standard security questionnaire item|Protects teams holding customer data|Someone must respond to the alerts
jsm|Jira Service Management|#1868db|jira|it,operations|Service desk|atlassian.com|3|2|sml|2|F|2|Internal help desk and request tracking|Links IT requests to engineering work|Best for staff requests, not shopper support|Keep the first setup small
tailscale|Tailscale|#242424|tailscale|it,developers|Network|tailscale.com|3|2|sml|1|F|1|Private network between your devices|Safe access to internal tools in minutes|Handy for connecting shops and back office|Not a full security suite
vanta|Vanta|#2a0d45||it|Compliance|vanta.com|3|1|sm|3|Q|2|Collects evidence for SOC 2 and similar audits|Unblocks deals that wait on a security report|Rarely asked for by consumers|You still pay an auditor separately
figma|Figma|#1e1e1e|figma|design|Interface design,Whiteboard|figma.com|3|3|sml|2|F|1|Interface design and prototyping in the browser|Shared libraries keep complex products consistent|Quick prototypes for testing with real shoppers|Watch paid seats as viewers become editors
notion|Notion|#f4f4f2|notion|design,marketing,operations|Docs|notion.com|3|3|sml|1|F|1|Docs, wikis and light project tracking|Research, specs and decisions in one place|Good home for campaign calendars and brand guides|Needs an owner or it gets messy
framer|Framer|#0055ff|framer|design,marketing|Website|framer.com|2|3|sm|1|F|1|Design and publish polished websites|Great for launch pages; lighter for large content sites|Motion-rich brand pages without code|Moving a site out later is hard
miro|Miro|#ffd02f|miro|design,operations|Whiteboard|miro.com|3|2|sml|1|F|1|Shared whiteboard for workshops|Good for mapping long buying journeys|Useful for journey maps and campaign ideas|Boards sprawl without tidy-up
maze|Maze|#000000||design|User research|maze.co|3|3|sml|2|F|1|Tests prototypes with real people|Quick checks with your own customer list|Find consumer testers without recruiting yourself|Hard-to-reach professionals still need recruiting
dovetail|Dovetail|#5b2be0||design|User research|dovetail.com|3|2|ml|2|F|2|Stores and searches interviews and feedback|Turns long customer calls into shared evidence|Helps when you run regular interviews|Value depends on steady research
adobe|Adobe Creative Cloud|#da1f26|adobecreativecloud|design,marketing|Creative|adobe.com|2|3|sml|3|T|2|Professional photo, video and print tools|Worth it if you make video or print in-house|The standard for product photos and packaging|Yearly plans can carry cancellation fees
supabase|Supabase|#2b9f6d|supabase|developers|Backend|supabase.com|3|3|sm|1|F|1|Postgres database with logins and storage|Row-level rules suit multi-customer products|Ship an app with logins in a weekend|Learn the access rules before launch
vercel|Vercel|#000000|vercel|developers|Hosting|vercel.com|3|3|sml|2|F|1|Hosts web apps with a preview for each change|Share a working preview with a customer|Fast pages for storefronts and launches|Usage pricing needs a spending limit
sigma|Sigma|#171717||developers,finance|Analytics|sigmacomputing.com|3|2|ml|3|T|2|Spreadsheet-style analysis on your data warehouse|Embed reports for customers or give finance live numbers|Good for sales and stock analysis|You need a data warehouse first
github|GitHub|#24292f|github|developers|Code|github.com|3|3|sml|1|F|1|Code hosting, review and automation|Review rules and audit trails customers expect|Same workflow from one developer to hundreds|Security extras cost more
linear|Linear|#5e6ad2|linear|developers,design|Issue tracking|linear.app|3|3|sm|1|F|1|Fast issue and roadmap tracking|Connects customer requests to roadmap items|Keeps small product teams moving|Opinionated; heavy custom workflows do not fit
sentry|Sentry|#362d59|sentry|developers|Monitoring|sentry.io|3|3|sml|1|F|1|Catches app errors with the line that caused them|See which customer hit the bug|Finds crashes shoppers never report|Tune noise early or people ignore it
posthog|PostHog|#f54e00|posthog|developers,marketing|Analytics|posthog.com|3|3|sm|1|F|2|Product analytics, replays and feature flags|See which accounts use which feature|Funnels and experiments for consumer apps|Replays need privacy settings
twilio|Twilio|#e31b3c|twilio|developers,sales|Text messaging|twilio.com|2|3|sml|2|U|3|Adds texts, calls and codes to your product|Good for login codes and call routing|Order updates and reminders by text|Sender registration takes time
wise|Wise|#9fe870||finance|International payments,Spend and cards|wise.com|3|2|sm|1|U|1|Holds, sends and receives money in many currencies|Pay overseas vendors and get paid like a local business|Useful for paying suppliers abroad; it is not a store checkout|Fees vary by currency, so price your usual routes first
airtable|Airtable|#f4f5f2||operations,marketing|Databases and workflows|airtable.com|3|3|sml|2|F|1|Turns shared tables into custom apps and automations|Tracks projects, vendors and launches without a developer|Runs campaign calendars and product catalogs in one place|Agree on who owns each table before it spreads
nominal|Nominal|#101214||hardware|Test data analysis|nominal.io|3|2|ml|4|Q|2|Collects and analyzes test data from physical machines|Built for aerospace, defense and vehicle test teams|Suits consumer hardware makers that run heavy testing|Not for software-only teams
wiz|Wiz|#eef3ff||it,developers|Cloud security|wiz.io|3|3|ml|4|Q|1|Finds risky settings and weak spots across your cloud|Helps answer the security reviews large customers send|Protects the shopper data you hold in the cloud|Priced for sizeable cloud estates
snyk|Snyk|#21204b||developers,it|Code security|snyk.io|3|3|sml|2|F|1|Checks code and open-source parts for known flaws|Fix issues before a customer audit finds them|Keeps app and checkout code patched|Set priorities or the alert list gets long
jfrog|JFrog|#2f9e36||developers,it|Software releases|jfrog.com|3|2|ml|3|T|2|Stores, scans and ships software builds|Trace exactly what went into each release|Useful for apps with frequent releases|More than a small team needs
cato|Cato Networks|#f3f7f5||it|Network|catonetworks.com|3|2|ml|3|Q|2|Joins office networks and security into one cloud service|Connects branches and remote staff under one policy|Links stores and warehouses without separate hardware|Plan the move site by site
island|Island|#eef4f1||it|Browser security|island.io|3|2|ml|3|Q|2|Work browser with security controls built in|Gives contractors safe access without a company laptop|Suits call centers and store staff on shared machines|People have to switch browsers
axonius|Axonius|#f3f3f1||it|Device management|axonius.com|3|2|ml|3|Q|2|Lists every device, user and app from the tools you own|Shows what is missing protection before an audit|Tracks devices across many stores or sites|Only as complete as the tools you connect
sailpoint|SailPoint|#f2f3fa||it|Identity|sailpoint.com|3|2|l|4|Q|3|Controls who can access what across a large company|Automates access reviews that auditors ask for|Handles seasonal staff joining and leaving at scale|A long project; smaller firms can start with Okta
solarwinds|SolarWinds|#f7f5f2||it|Monitoring,Network|solarwinds.com|3|2|ml|3|T|2|Monitors networks, servers and databases|Good for mixed office and cloud systems|Watches store and warehouse networks|Its software was breached in 2020, so expect security questions
pagerduty|PagerDuty|#06983a||it,developers|Incident alerts|pagerduty.com|3|3|sml|2|F|1|Alerts the right person when systems break|Helps you meet uptime promises to customers|Get checkout outages fixed faster|Tune alerts early to avoid burnout
uipath|UiPath|#e8461b||it,operations|Automation|uipath.com|3|2|ml|3|T|2|Software robots that handle repetitive office tasks|Moves data between old systems with no connection|Speeds up returns, claims and order entry|Robots break when screens change, so budget upkeep
electric|Electric|#e8316b||it|Device management|electric.ai|3|2|sm|2|Q|1|Outsourced IT support and device setup for small firms|Covers onboarding and laptops before you hire IT|Handy for small teams with no IT person|Less suited once you have an IT team
dashlane|Dashlane|#1b0f0a||it|Passwords|dashlane.com|3|2|sml|1|T|1|Password manager with alerts for risky logins|Spots weak and reused passwords across staff|Protects shared store and social accounts|Compare with 1Password; you need only one
unframe|Unframe|#ffffff||it,operations|AI agents|unframe.ai|3|2|l|4|Q|2|Builds custom AI tools for large companies|Turns a specific workflow into a working tool quickly|Used for service and back-office work, not shopping|Agree on who owns the result before you start
nebius|Nebius|#daff33||developers,it|AI infrastructure|nebius.com|3|2|ml|3|U|2|Rents graphics chips and cloud tools for AI work|Train and run models without buying hardware|Useful if AI features are central to your app|Needs engineers who know AI workloads
nuro|Nuro|#f4f4f2||hardware|Self-driving|nuro.ai|3|2|l|4|Q|3|Self-driving system for carmakers and ride services|Licensed by vehicle and mobility companies|Reaches consumers through partner vehicles|A partnership, not an off-the-shelf purchase
physint|Physical Intelligence|#faf9f6||hardware|Robotics|pi.website|3|1|ml|3|Q|3|AI models that let robots handle everyday tasks|Adds general skills to robots you build or run|Not sold to consumers|Early technology; plan for research time
helsing|Helsing|#ddd8ce||hardware|Defense systems|helsing.ai|3|1|l|4|Q|3|AI software and autonomous systems for defense|Sells to governments and defense partners|Not for consumer companies|Only for defense buyers, with strict controls
samsara|Samsara|#00263e||hardware,operations|Fleet and sensors|samsara.com|3|2|ml|3|Q|2|Cameras, trackers and sensors for vehicles and sites|Tracks fleets, drivers and equipment in one place|Helps retailers run their own delivery fleet|Multi-year contracts are common
flux|Flux|#1e1f24||hardware|Circuit design|flux.ai|3|3|sm|2|F|1|Designs circuit boards in the browser with AI help|Move from idea to board without heavy desktop tools|Good for small consumer gadget teams|Have an engineer check boards before production
rescale|Rescale|#0c2f52||hardware|Simulation|rescale.com|3|2|ml|4|Q|2|Runs engineering simulations on cloud computers|Test designs without owning a computing cluster|For consumer products that need heavy testing|Large runs get expensive, so set limits
fictiv|Fictiv|#16b99a||hardware|Manufacturing|fictiv.com|3|3|sml|2|U|1|Orders custom machined, molded and printed parts|Instant quotes from prototype to production|Bridges a first batch and a full product launch|Check lead times for each material
ntop|nTop|#f3f3f1||hardware|3D design|ntop.com|3|1|ml|4|Q|3|Engineering design software for complex shapes|Makes light, strong parts for aerospace and medical|Occasional use in sports gear|Takes training for traditional CAD users
viam|Viam|#0b0b0c||hardware,developers|Robotics|viam.com|3|2|sml|2|U|2|Software to connect, control and update robots|Manage machines in the field from one place|Works for connected consumer devices|You supply the hardware
apptronik|Apptronik|#f4f4f2||hardware|Robotics|apptronik.com|3|1|l|4|Q|3|Humanoid robots for factories and warehouses|Pilots for moving totes and feeding lines|Not a home robot|Still at the pilot stage
basepower|Base Power|#1e4d2b||hardware|Energy|basepowercompany.com|1|3|s|1|Q|1|Home battery backup with an electricity plan|Mostly for homes, not offices|Keeps a Texas household running in an outage|Only offered in parts of Texas
saronic|Saronic|#b8ff4d||hardware|Defense systems|saronic.com|3|1|l|4|Q|3|Self-piloting boats for navies|Built for defense and maritime agencies|Not for consumer companies|Only for government and defense buyers
augury|Augury|#1a1740||hardware,operations|Machine health|augury.com|3|2|ml|4|Q|2|Sensors that warn before factory machines fail|Cuts unplanned downtime on production lines|Used by food and household goods makers|Pays off with many critical machines
granola|Granola|#b2c248||operations,sales|Meeting notes|granola.ai|3|2|sml|1|F|1|Turns your rough meeting notes into clean ones|Keeps call notes without a bot joining|Good for vendor and team calls|Tell people when you are recording
listenlabs|Listen Labs|#f7f7f5||design,marketing|User research|listenlabs.ai|2|3|ml|3|Q|1|AI that interviews customers and sums up the answers|Reaches more buyers than you could call yourself|Hear from many shoppers in days|Check summaries against the real recordings
impact|impact.com|#fbf4f2||marketing|Partnerships|impact.com|2|3|sml|2|Q|2|Runs affiliate, creator and referral programs|Tracks referral partners and resellers|Pays creators and affiliates on real sales|Someone has to recruit and manage partners
modal|Modal|#0c0f0b||developers|AI infrastructure|modal.com|3|3|sml|2|F|1|Runs AI and data code in the cloud, on demand|Add AI features without managing servers|Scales up for traffic spikes, then back down|Python first; watch idle settings
langchain|LangChain|#0a1a2b||developers|AI agents|langchain.com|3|3|sml|1|F|2|Tools for building and testing AI agents|Trace what an agent did when a customer asks|Test assistants before shoppers use them|Changes quickly, so pin your versions
merge|Merge|#f4f1ea||developers|Integrations|merge.dev|3|1|sml|3|F|1|One connection to many HR, sales and finance apps|Offer customers the integrations they ask for|Little use for consumer apps|Cost grows with each connected customer
exa|Exa|#1018eb||developers|Search API|exa.ai|3|3|sml|2|F|1|Web search built for AI apps|Research companies and people inside your product|Adds fresh answers to a consumer assistant|Compare result quality on your own queries
cognition|Cognition|#f2f2f0||developers|Coding agents|cognition.ai|3|2|sml|3|U|1|Makes Devin, an AI software engineer|Clears migrations and small tickets in the background|Helps small app teams get more done|A person still needs to review its code
writer|Writer|#f4f4f2||marketing,it|AI agents|writer.com|3|2|l|4|Q|2|AI writing and agents that follow company rules|Keeps large teams on message and on policy|Speeds up product copy across many pages|Built for larger companies
merciv|Merciv|#121212||marketing|Consumer insights|merciv.com|1|3|ml|3|Q|2|Combines your data, research and the web into answers|Little to gain unless you sell to consumers|Explains why shoppers are changing brands|A young company, so ask for references
knot|Knot|#000000||finance,developers|Card linking|knotapi.com|3|1|ml|3|Q|2|Lets bank apps update a saved card at many stores|Helps card issuers become the default card|Reaches consumers only through a bank or card app|For banks and card companies only
pagaya|Pagaya|#f3f7ff||finance|Lending|pagaya.com|3|1|l|4|Q|3|AI that helps lenders approve more borrowers|Adds a second look at loans you would decline|Reaches consumers only through lenders|For lenders; expect a compliance review
celonis|Celonis|#0b0b0b||operations,finance|Process analysis|celonis.com|3|2|l|4|Q|3|Shows how work really flows through your systems|Finds late payments and stuck orders|Good for large supply chains and returns|Needs clean data and a process owner
naturalint|Natural Intelligence|#e5394c||marketing|Lead generation|naturalint.com|2|3|ml|3|Q|1|Runs comparison sites that send ready-to-buy visitors|Works for software and business services|Strong for finance, insurance and home services|Track lead quality, not only volume
mondaywork|monday.com|#fdfdfd||operations,marketing,it|Project tracking|monday.com|3|2|sml|2|F|1|Shared boards for projects and team workflows|Runs client work, requests and launches together|Plans campaigns and store openings|Set naming rules before boards multiply
appsflyer|AppsFlyer|#141414||marketing|Ad measurement|appsflyer.com|1|3|ml|3|F|2|Shows which ads bring in app installs and sales|Only useful if you have a mobile app|The usual pick for consumer app marketing|Setup needs a developer
similarweb|Similarweb|#ffffff||marketing,sales|Market research|similarweb.com|3|3|ml|3|T|1|Estimates traffic and trends for any website|Spot growing accounts and size up rivals|See where rival stores get their visitors|Small-site numbers are rough estimates
wix|Wix|#fafafa||marketing,design|Website|wix.com|2|3|sm|1|F|1|Website builder with bookings and a store|Quick site for a small service business|Easy for shops, salons and restaurants|You cannot switch templates later
base44|Base44|#fbf6f1||developers,operations|App builder|base44.com|2|3|sm|1|F|1|Describe an app and AI builds it|Quick internal tools without a developer|Fast way to test a consumer app idea|Review security before storing customer data
payoneer|Payoneer|#fafafa||finance|International payments|payoneer.com|3|2|sm|1|U|1|Get paid by overseas clients and marketplaces|Good for agencies and contractors abroad|Collects payouts for marketplace sellers|Compare fees with Wise for your currencies
hibob|HiBob|#fff3f4||operations|Payroll and HR|hibob.com|3|2|m|3|Q|2|HR platform for growing companies|Handles teams spread across countries|Works for head-office staff more than shift workers|Check which countries payroll covers
luma|Luma AI|#eff0f2||design,marketing|Video and images|lumalabs.ai|2|3|sm|2|F|1|Makes video and images from a description|Quick product explainers and concept clips|Ad and social video without a shoot|Check usage rights for ads
bendingspoons|Bending Spoons|#000000||marketing,operations|Consumer apps|bendingspoons.com|2|3|sml|1|F|1|Owns apps such as Evernote, WeTransfer and Vimeo|Useful through its apps, like Vimeo for video|Pick the app you need rather than the company|Prices rose at some apps after it bought them
activecampaign|ActiveCampaign|#004cff||marketing,sales|Email,CRM|activecampaign.com|3|3|sm|2|T|2|Automates email, text messages and follow-ups|Nurtures leads and hands warm ones to sales|Sends offers based on what shoppers do|Price rises with the number of contacts
sproutsocial|Sprout Social|#ebf9eb||marketing|Social media|sproutsocial.com|2|3|sml|3|T|1|Plans, publishes and measures social media posts|Keeps company and executive accounts on one calendar|Answers shopper comments and messages in one inbox|Priced per person, so large teams pay more
amperity|Amperity|#e3f13c||marketing|Customer data|amperity.com|1|3|l|4|Q|3|Joins scattered customer records into one profile|Built for consumer brands with large customer lists|Recognizes the same shopper in store and online|Needs plenty of customer data to pay off
g2|G2|#ff492c||sales,marketing|Software reviews|g2.com|3|1|sml|3|F|1|Review site where companies compare software|Reviews build trust and show who is researching you|Only useful if you sell software|You need a steady flow of customer reviews
keeper|Keeper|#000000||it|Passwords|keepersecurity.com|3|2|sml|1|T|1|Stores and shares passwords and secret keys|Controls access to sensitive systems and logs its use|Protects shared logins across stores|Compare with 1Password; you need only one
logicgate|LogicGate|#f8f9fc||it,operations|Compliance|logicgate.com|3|2|ml|4|Q|3|Tracks risks, controls and audits in one place|Handles vendor reviews and customer security questions|Helps large retailers manage rules and vendors|Set up one process before adding more
extrahop|ExtraHop|#f7f5fa||it|Network|extrahop.com|3|2|l|4|Q|2|Watches network traffic for attacks and faults|Finds intruders that other tools miss|Watches store and payment networks|Needs someone to act on the alerts
aws|AWS|#232f3e||developers,it|Hosting|aws.amazon.com|3|3|sml|2|U|3|Cloud servers, storage, databases and AI services|Meets the security needs of large customers|Handles big traffic swings around sales|Set spending alerts from day one
pulumi|Pulumi|#fbfaff||developers,it|Cloud setup|pulumi.com|3|3|sml|2|F|2|Sets up cloud systems using ordinary code|Repeat the same setup for each customer or region|Copy a tested setup before a big launch|Needs developers who know your cloud
smartsheet|Smartsheet|#0f2d56||operations,marketing|Project tracking|smartsheet.com|3|2|sml|2|T|1|Spreadsheet-style project plans and reports|Runs client projects and approvals across teams|Plans store openings and seasonal campaigns|Large sheets get slow, so split them up
tableau|Tableau|#fafbfd||operations,marketing,finance|Dashboards|tableau.com|3|3|ml|3|T|2|Turns company data into charts and dashboards|Shows pipeline and revenue in one view|Compares sales by store, product and region|Someone has to keep the data clean
project44|project44|#0072ec||operations|Shipment tracking|project44.com|3|3|l|4|Q|3|Tracks freight and deliveries across carriers|Warns business customers about late shipments|Gives shoppers better delivery dates|Pays off with a high volume of shipments
hologram|Hologram|#bffd11||hardware,developers|Device connectivity|hologram.io|3|2|sml|2|U|1|SIM cards and mobile data for connected devices|Keeps machines online across many countries|Suits trackers and other gadgets that leave home|Estimate data use per device first
carbonrobotics|Carbon Robotics|#f7f2ee||hardware|Farm robots|carbonrobotics.com|3|1|l|4|Q|3|Farm machines that kill weeds with lasers|Cuts weeding labor and chemicals on large farms|Not for home gardens|A major equipment purchase for big growers
brinc|BRINC|#0b0b0c||hardware|Drones|brincdrones.com|3|1|ml|4|Q|3|Drones for police, fire and rescue teams|Sells to public safety agencies|Not for consumers|Check local drone and privacy rules
wistia|Wistia|#f6f7ff||marketing|Video hosting|wistia.com|3|2|sml|2|F|1|Hosts videos and webinars and shows who watched|Turns product videos and webinars into leads|Suits product demos on your own site|Costs rise with the number of videos
creatoriq|CreatorIQ|#f8fafc||marketing|Creator campaigns|creatoriq.com|1|3|l|4|Q|2|Finds creators and measures paid social campaigns|Useful only if creators reach your buyers|Runs large creator programs and tracks sales|Smaller brands may not need this much
tapcart|Tapcart|#fdf9f1||marketing,design|Mobile app|tapcart.com|1|3|sml|3|T|1|Turns a Shopify store into a mobile app|Little use unless you sell online|Brings repeat shoppers back with app alerts|Works only with Shopify stores
gumgum|GumGum|#09131d||marketing|Advertising|gumgum.com|2|3|ml|3|Q|2|Places ads to match what people are viewing|Reaches buyers without tracking them|Builds brand awareness across web and streaming TV|Needs a real ad budget to show results
toast|Toast|#ff4c00||sales,operations,finance|Storefront,Payments|pos.toasttab.com|1|3|sml|2|Q|2|Checkout, ordering and payments for restaurants|Only for food and drink businesses|Handles tables, takeout and online orders together|Runs on Toast's own hardware and payments
blackline|BlackLine|#0b0b0b||finance|Accounting|blackline.com|3|2|l|4|Q|3|Automates month-end close and account matching|Speeds up the close across many companies|Matches high volumes of store transactions|Built for large finance teams
floqast|FloQast|#13362a||finance|Accounting|floqast.com|3|2|ml|3|Q|2|Checklists and matching for month-end close|Shows who is holding up the close|Helps multi-store finance teams stay on time|Sits on top of your accounting system
zestai|Zest AI|#1c2335||finance|Lending|zest.ai|3|1|ml|4|Q|3|AI that helps lenders judge credit and fraud|Built for banks and credit unions|Reaches consumers only through lenders|For lenders; expect a compliance review
rapid7|Rapid7|#000000||it|Monitoring,Endpoint security|rapid7.com|3|2|ml|3|T|2|Finds security gaps and watches for attacks|Adds round-the-clock security staff|Watches store systems and customer data|Decide which alerts your team will handle
smartbear|SmartBear|#fdf9f5||developers|Software testing|smartbear.com|3|3|sml|2|T|2|Tests apps and the connections between them|Catches faults before customers do|Checks sign-up and checkout before each release|It is a set of products, so pick what you need
servicetitan|ServiceTitan|#0b2a4a||operations,sales|Field service|servicetitan.com|2|3|sml|3|Q|3|Runs plumbing, heating and other trade businesses|Handles commercial jobs and contracts|Books home visits, sends techs and takes payment|Built only for the trades
cornerstone|Cornerstone|#fffaf8||operations|Staff training|cornerstoneondemand.com|3|2|l|4|Q|3|Training, skills and reviews for large workforces|Tracks required training for audits|Trains store staff across many sites|A big setup for a small team
pega|Pega|#f9fafc||operations,it|Automation|pega.com|3|3|l|4|Q|3|Automates complex work in large companies|Handles claims, onboarding and service cases|Used by banks and insurers with many customers|Needs trained staff or a partner
onshape|Onshape|#fbfcfa||hardware,design|3D design|onshape.com|3|2|sml|2|F|1|3D product design that runs in the browser|Whole team edits one design with full history|Good for small consumer product teams|Free plan makes your designs public
formlabs|Formlabs|#f8faff||hardware|3D printing|formlabs.com|3|3|sml|3|Q|1|Professional 3D printers and materials|Makes prototypes and tooling in-house|Tests product shapes before paying for molds|Budget for resin and cleanup
bostondynamics|Boston Dynamics|#f7f9fb||hardware|Robotics|bostondynamics.com|3|1|l|4|Q|3|Robots for inspection and warehouse work|Checks plants and unloads trucks|Not sold for home use|A major purchase, so start with one site
tulip|Tulip|#01263e||hardware,operations|Factory apps|tulip.co|3|2|ml|3|T|2|Build apps that guide and track factory work|Cuts mistakes and records every step|Helps consumer goods makers track quality|Someone must build and own the apps
hadrian|Hadrian|#0c2340||hardware|Manufacturing|hadrian.co|3|1|l|4|Q|2|Automated factories making precision metal parts|Built for aerospace and defense suppliers|Not for consumer products|Best for ongoing programs, not single parts
solvd|Solvd|#ffffff||developers,it|AI development|solvd.com|3|3|l|4|Q|3|Engineers who build custom AI and software for you|Turns a stalled AI pilot into a working product|Builds shopping, search and support features for big brands|A services firm, not an app; agree on scope first
eightam|8am|#fff6f1||finance,operations|Payments,Practice management|8am.com|2|3|sm|2|Q|2|Payments and case tools for law and accounting firms|Bills business clients and tracks each matter|Handles injury, immigration and other personal cases|Made for professional firms; pick the product that fits
`.trim().split('\n').map(l => {
  const [id,name,color,icon,roles,jobs,site,b,c,sizes,cost,entry,setup,what,whyB,whyC,watch] = l.split('|');
  return {id,name,color,icon,roles:roles.split(','),jobs:jobs.split(','),site,b:+b,c:+c,sizes,cost:+cost,entry,setup:+setup,what,whyB,whyC,watch};
});
const ENTRY = {F:'Free plan',T:'Free trial',U:'Pay as you go',Q:'Talk to sales'};
const COST = ['','Low','Moderate','High','Very high'];
const SETUP = ['','Days','Weeks','Months'];
const SIZE = {s:'1 to 50',m:'51 to 500',l:'Over 500'};
const inkOn = hex => {const n=parseInt(hex.slice(1),16);return (.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))>165?'#111':'#fff'};

// Popularity, collected 30 December 2026. id | site rank | people | label | businesses | label
// Site rank: Tranco list, 29 Dec 2026 (tranco-list.eu). Blank when the site is shared with other products.
// Counts: published by each company. Blank when none was found.
const SIZES = `
ga|222||||
cloudflare|2||||
github|31|225e6|225M+ developers||
sentry|112|4e6|4M developers|2e5|200,000+ organizations
shopify|149|||2e6|Millions of merchants
stripe|235|||5e6|5M+ businesses
datadog|281|||33500|About 33,500 customers
salesforce|282|||15e4|150,000+ companies
canva|293|260e6|260M monthly users||
hubspot|317|||306e3|306,000+ customers
okta|346||||
calendly|450|20e6|20M+ users||
braze|466|||2700|2,700+ brands
klaviyo|508|||2e5|200,000+ customers
figma|849|13e6|13M+ monthly users||
posthog|949|||5e5|500,000+ teams
tailscale|1014|||6e4|60,000 businesses
twilio|1062|||335e3|335,000+ brands
wise|1068|18.9e6|18.9M customers|9e5|900,000+ businesses
notion|1272|100e6|100M+ registered users||
crowdstrike|1871||||
onepassword|2060|||2e5|200,000+ businesses
square|2157|||2e6|Millions of sellers
semrush|2354||||
miro|2510|100e6|100M+ users|25e4|250,000+ companies
customerio|2556|||11e3|11,000+ brands
airtable|2647|10e6|10M active users|5e5|500,000+ organizations
vercel|2667||||
webflow|2682|||3e5|300,000+ brands
docusign|3049|||1.9e6|1.9M customers
netsuite|3430|||43e3|43,000+ customers
supabase|3695|10e6|10M+ registered developers||
zoominfo|4852||||
framer|4869||||
apollo|6892|||4e4|40,000 paying customers
maze|6956|||6e4|60,000 brands
linear|7375|||5e4|50,000+ companies
pipedrive|7779|||1e5|100,000+ companies
outreach|10489||||
salesloft|10905|||4e3|4,000+ sales teams
gong|11436|||5e3|5,000+ customers
ramp|12228|||1e5|100,000+ businesses
bill|12390|||5e5|500,000+ businesses in its network
rippling|12921|||2e4|20,000+ customers in 2025
jamf|14701|||78e3|78,000+ organizations
pandadoc|15207|||5e4|50,000+ customers
vanta|15874|||2e4|20,000+ companies
close|19390|||11500|11,500+ businesses
mercury|25206|||3e5|300,000+ customers
clickhouse|25558|1e5|100,000+ developers||
lusha|27102|||28e4|280,000+ teams
clay|29486|||5e5|500,000+ teams
instantly|31721|||5e4|50,000+ sales teams
sigma|33558|5e5|500,000+ users||
gorgias|35126|||17e3|17,000+ brands
lemlist|38496|||2e4|20,000+ sales teams
attio|46335|||36e3|36,000+ customers
profound|52473||||
dovetail|107993||||
rho|267566||||
nominal|361593||||
linkedin||1.5e6|1.5M+ sellers||
zohocrm||||35e4|350,000+ businesses
mondaycrm||||35e3|35,000+ customers
quickbooks||||8.9e6|8.9M Intuit online customers
wiz|5980||||
snyk|11900||||
jfrog|16806||||
cato|4469||||
island|2058||||
axonius|141267||||
sailpoint|29338||||
solarwinds|10449||||
pagerduty|15143||||
uipath|8145||||
electric|235417||||
dashlane|5187||||
unframe|666412||||
nebius|27138||||
nuro|258035||||
physint|228508||||
helsing|168820||||
samsara|3931|||2e4|20,000+ operations
flux|154263|1e6|1M+ sign-ups||
rescale|262800||||
fictiv|161726|||3e3|3,000+ brands
ntop|494570||||
viam|124997||||
apptronik|232899||||
basepower|273265||||
saronic|307935||||
augury|190748||||
granola|3294||||
listenlabs|285973||||
impact|4728|||6500|6,500+ brands
modal|28807||||
langchain|11151|||7e3|7,000+ customers
merge|75265||||
exa|22520||||
cognition|10229||||
writer|36958||||
knot|404919||||
pagaya|912202||||
celonis|58872|||1400|1,400+ companies
naturalint|132563|||1e3|1,000+ brands
mondaywork|3155|||65783|65,000+ customers with over 10 users
appsflyer|329|||15e3|15,000 brands
similarweb|3983|||6e3|6,000+ customers
wix|639|317e6|317M registered users||
base44|15314|2e6|2M+ users||
payoneer|15268||||
hibob|10577|||5500|5,500+ companies
luma|20008||||
bendingspoons|||500M+ monthly users across all its apps||
tableau|3240||||
smartsheet|3622||||
g2|3683||||
sproutsocial|3837|||3e4|30,000+ brands
keeper|10918|||1e5|100,000+ business customers
activecampaign|10959||||
logicgate|45292||||
pulumi|60562|||4e3|4,000+ companies
project44|105750|||1e3|1,000+ brands
extrahop|116640||||
amperity|154077|||400|400+ brands
hologram|290628||||
carbonrobotics|314949||||
brinc|652345||||
gumgum|739||||
rapid7|1859|||11e3|11,000+ companies
toast|2037||||
wistia|3694||||
servicetitan|15005||||
blackline|18317||||
onshape|19344||||
smartbear|19888|||32e3|32,000+ customers
formlabs|22056||||
pega|25182||||
bostondynamics|29069||||
tapcart|30143||||
cornerstone|60969||||
tulip|78091||||
creatoriq|89552||||
floqast|188371|||3500|3,500+ companies
hadrian|458689||||
zestai|520197||||
solvd|||||
eightam|307984|26e4|260,000+ professionals||
`.trim().split('\n').map(l => l.split('|'));
for (const [id,rank,people,peopleTxt,firms,firmsTxt] of SIZES) Object.assign(TOOLS.find(t => t.id === id), {rank:+rank,people:+people,peopleTxt,firms:+firms,firmsTxt});

// Head offices. id | a Austin, n New York, s San Francisco Bay Area, c Chicago, w Seattle area, b Boston area, l Los Angeles area, i Israel | as shown
const PLACE = {a:'Austin',n:'New York',s:'San Francisco Bay Area',c:'Chicago',w:'Seattle area',b:'Boston area',l:'Los Angeles area',i:'Israel'};
for (const t of TOOLS) Object.assign(t, {place:'',where:''});
`
sailpoint|a|Austin
solarwinds|a|Austin
apptronik|a|Austin
basepower|a|Austin
saronic|a|Austin
crowdstrike|a|Austin
knot|n|New York
merciv|n|New York
ntop|n|New York
viam|n|New York
electric|n|New York
uipath|n|New York
modal|n|New York
datadog|n|New York
ramp|n|New York
rho|n|New York
clay|n|New York
profound|n|New York
braze|n|New York
wiz|ni|New York, founded in Israel
axonius|ni|New York, founded in Israel
augury|ni|New York, founded in Israel
payoneer|ni|New York, founded in Israel
pagaya|ni|New York and Tel Aviv
listenlabs|s|San Francisco
langchain|s|San Francisco
merge|s|San Francisco
exa|s|San Francisco
writer|s|San Francisco
cognition|s|San Francisco
physint|s|San Francisco
pagerduty|s|San Francisco
samsara|s|San Francisco
flux|s|San Francisco
rescale|s|San Francisco
fictiv|s|San Francisco
webflow|s|San Francisco
apollo|s|San Francisco
rippling|s|San Francisco
stripe|s|San Francisco
mercury|s|San Francisco
cloudflare|s|San Francisco
okta|s|San Francisco
notion|s|San Francisco
sentry|s|San Francisco
posthog|s|San Francisco
airtable|s|San Francisco
vanta|s|San Francisco
figma|s|San Francisco
linear|s|San Francisco
salesforce|s|San Francisco
github|s|San Francisco
docusign|s|San Francisco
twilio|s|San Francisco
vercel|s|San Francisco
gorgias|s|San Francisco
pandadoc|s|San Francisco
appsflyer|si|San Francisco, founded in Israel
gong|si|San Francisco, founded in Israel
nuro|s|Mountain View, San Francisco Bay Area
ga|s|Mountain View, San Francisco Bay Area
quickbooks|s|Mountain View, San Francisco Bay Area
luma|s|Redwood City, San Francisco Bay Area
clickhouse|s|San Francisco Bay Area
adobe|s|San Francisco Bay Area
bill|s|San Francisco Bay Area
linkedin|s|San Francisco Bay Area
unframe|si|Cupertino and Tel Aviv
jfrog|si|Sunnyvale and Israel
cato|i|Tel Aviv
naturalint|i|Tel Aviv
mondaywork|i|Tel Aviv
mondaycrm|i|Tel Aviv
wix|i|Tel Aviv
hibob|i|Tel Aviv
base44|i|Tel Aviv
similarweb|i|Israel and New York
snyk|ib|Boston, founded in Tel Aviv and London
island|i|Dallas, founded in Israel
lusha|i|Founded in Israel
celonis|n|Munich and New York
helsing||Munich
granola||London
attio||London
impact||Santa Barbara
nebius||Amsterdam
bendingspoons||Milan
activecampaign|c|Chicago
sproutsocial|c|Chicago
g2|c|Chicago
keeper|c|Chicago
logicgate|c|Chicago
project44|c|Chicago
hologram|c|Chicago
outreach|w|Seattle
aws|w|Seattle
tableau|w|Seattle
extrahop|w|Seattle
pulumi|w|Seattle
amperity|w|Seattle
carbonrobotics|w|Seattle
brinc|w|Seattle
smartsheet|w|Bellevue
hubspot|b|Cambridge
klaviyo|b|Boston
toast|b|Boston
wistia|b|Cambridge
rapid7|b|Boston
onshape|b|Boston
formlabs|b|Boston
bostondynamics|b|Waltham
smartbear|b|Somerville
pega|b|Waltham
tulip|b|Somerville
servicetitan|l|Glendale
blackline|l|Los Angeles
floqast|l|Los Angeles
cornerstone|l|Santa Monica
creatoriq|l|Los Angeles
tapcart|l|Santa Monica
hadrian|l|Torrance
gumgum|l|Santa Monica
zestai|l|Burbank
solvd|s|Walnut Creek
eightam|a|Austin
`.trim().split('\n').forEach(l => {const [id,place,where] = l.split('|');Object.assign(TOOLS.find(t => t.id === id), {place,where})});
