1.) Architectural Layer and Step
CampusKeks is built upon the structure of the Client-Server model and five-layer backend request flow.

The Five Layer backend flow is listed as follows;
Routes → Middleware → Controller → Model → Database

Each functions as follows;
1. Routes(Entry & Routing) : 
They match the incoming http request for thr exact route and controller handler for that domain.

2. Middleware :
Middleware in this application when its working through the prd authenticates and checks permissions so users that arent authorized are not able to alter availability and pick-up options.

Middleware validares queries by confirming things like vehicle availability status,checking non empty vehicles and non empty charge values and immediately return a Bad Request or 401/403 error if anything is off—stopping bad data before the database is touched.

3. Controller 
A controller recieves the request and helps to pick out important needs e.g operator id
The Controller also pick the appropreiate model/Function without embidding raw sql.

4. Model
Apples Domain rules and Keeps datebase interaction encapsulated.

5. Database
Databases help to return the scored record and/or the result set.

6. Controller - Outgoing(Response Formatting).

2.) Components of the Campus Keks Backend

+ Authentication & Access Control : This is the component of the backend which is responsible for the sign in and authentication to authorized users.

+ Destination,Routes  & Pickup Points; This is responsible for identifying Students Destination, Preffered routes to plan Cost Efficient trips.

+ Transport Availability ; This helps to track and update current operator availablity while enforcing timely updates so users arent limited to rely on outdated vehicle availability.

+ Operator & Student Profiles/Engagement; Supports student access to transport information and operator interface workflows (stating destinations, updating availability, and amending pick-up points).

+ Shared Concerns- Validation,Error Handling & Logging.

3.)
Why We Chose the Technology

+ When picking the tech stack for CAMPUSKEKS, we weighed the criterialike team skills, ecosystem, scalability, security, and whether it actually fits our requirements against the real limits we have in our PRD, like being a small student team on a tight schedule and needing the app to run fast even when campus network is poor.

+ Language & Framework — Node.js with Express: We already work with JavaScript, so using Node.js and Express lets us jump straight into building features instead of wasting time learning a brand-new language. It is also lightweight enough to give fast responses and use little data on campus, and even though Express does not force a strict layout on us, we just keep things clean ourselves by sticking to our layer boundaries