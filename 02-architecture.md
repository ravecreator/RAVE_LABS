Architecture Decision Report

Team – RAVE LABS

Project - Campus Keks (Campus transport co-ordination)

University - Babcock University

Member – 2

1. Architecture decision

Modular Monolith

We have opted to utilise modular monolith architecture for our Campus Keks MVP.

Team and project factors

Our six person team is building an MVP with Student, Keke Operator, Match, Notification and Pricing functionality. Although a complete microservice architecture would potentially offer increased capability, this would introduce superfluous complexity around networking, hosting and debugging; and is inappropriate for our student focussed MVP. Furthermore, a monolith can result in code ‘gluing’ if not appropriately organised as the project evolves.

Although our architecture is still monolithic, it is organised into distinct and isolated modules for example, Authentication, Listings, Search, Messaging and Reports. This leads to a clear structure. Where necessary modules can even be extracted and re-implemented as discrete microservices to aid future scalability.

2. Database and Hosting

PostgreSQL

We will be utilising PostgreSQL as our relational database.

Reason

Campus Keks necessitates a database that can manage and relate several different data types, such as Students and Keke Operators, Listings, Bookings and Locations. PostgreSQL is adept at relating data (via joins); and has transaction control to maintain data integrity. It also has in-built full text search capabilities which is precisely what is needed for our search functionality. For instance, Ada’s listing is efficiently related to her user profile by means of a foreign key relationship (`passenger_id`).

Managed Cloud Hosting

Our back-end Express API and PostgreSQL database will be hosted on a Managed Cloud Platform (examples include Render, Railway and Fly.io).

Reason

These hosting platforms offer plug-and-play hosting. They enable code to be deployed directly from a GitHub repository and subsequently automatically build and set-up a secure, live, publicly available HTTPS website with minimal user intervention. Consequently we avoid having to engage with the complicated procedures of provisioning, maintaining and configuring an uncustomised Linux virtual server (such as a vanilla VPS or AWS EC2). We can therefore entirely focus on the development of our product.

3. Build or Buy

In order to best build our product we have decided to both in-house build and purchase various components:

Built In-House

Student and Keke Operator functionality.

Matching and business logic to match Students and Keke Operators.

Personalised validation and matching criteria.

Purchased / Used

Authentication – Using well-established external token authentication services. Rather than trying to in-house construct intricate password security systems.

Email and Notification – Utilising specialist email sending services to notify users.

Image Handling – Using cloud based storage in order to securely store images for our product and kekes.

Hosting and Database – Hosting our API and database on a Managed Cloud Platform.                                                                         