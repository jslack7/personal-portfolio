export const caseStudies = {
    "peaceful-planner": {
        title: "My Peaceful Planner",
        category: "Personal Full-Stack Application",
        status: "Private Project",
        description:
            "A customizable digital planner designed to make everyday organization feel more approachable.",

        technologies: [
            "React", "Vite", "Supabase", "CSS", "PWA"
        ],

        overview:
            "My Peaceful Planner brings task management, scheduling, routines, and personalization together in a single application.",

        architecture:
            "The application uses a React front end, Vite development tooling, and Supabase for application services and persistence.",

        contributions: [
            "Developed task management and planning features.",
            "Designed responsive botanical interfaces.",
            "Implemented accessibility and personalization preferences.",
            "Worked on reminder and calendar functionality."
        ],

        validation: [
            "Feature acceptance testing",
            "Responsive layout verification",
            "Reminder behavior verification",
            "Accessibility preference testing"
        ],

        reflection:
            "This project has helped me explore how thoughtful software design can reduce unnecessary complexity while remaining functional and customizable.",

        images: [
            {
                src: `${import.meta.env.BASE_URL}images/projects/peaceful-planner/dashboard.webp`,
                alt: "My Peaceful Planner dashboard showing Gentle Focus and customizable summaries",
                caption: "Personalized Dashboard"
            },
            {
                src: `${import.meta.env.BASE_URL}images/projects/peaceful-planner/task-management.webp`,
                alt: "Task management interface with scheduling, reminders, and completion controls",
                caption: "Task Management"
            },
            {
                src: `${import.meta.env.BASE_URL}images/projects/peaceful-planner/calendar.webp`,
                alt: "Calendar event creation form with scheduling and reminder options",
                caption: "Calendar and Scheduling"
            },
            {
                src: `${import.meta.env.BASE_URL}images/projects/peaceful-planner/peaceful-spaces.webp`,
                alt: "My Peaceful Spaces hub displaying Daily Rhythm, Memory Garden, and other spaces",
                caption: "My Peaceful Spaces"
            }
        ]
    },

    "rooted-in-faith": {
        title: "Rooted in Faith",
        category: "Privacy-Focused Full-Stack Application",
        status: "In Development",
        description:
            "A private Scripture study application designed around secure access and personalized study.",

        technologies: [
            "React", "Vite", "Supabase", "MFA"
        ],

        overview:
            "Rooted in Faith provides a personalized environment for Scripture reading and research while prioritizing privacy and controlled access.",

        architecture:
            "The application combines React components with Supabase authentication, protected navigation, and structured application services.",

        contributions: [
            "Implemented authentication and protected routes.",
            "Developed multi-factor authentication workflows.",
            "Developed Scripture reader and navigation features.",
            "Documented development milestones and acceptance criteria."
        ],

        validation: [
            "323 automated tests passed at the Scripture reader and navigation milestone",
            "37 manual acceptance checks passed at that milestone",
            "Authentication and authorization testing"
        ],

        reflection:
            "The project emphasizes the importance of validating authentication behavior, protecting data, and documenting engineering decisions.",

        images: [
            {
                src: `${import.meta.env.BASE_URL}images/projects/rooted-in-faith/sanctuary.webp`,
                alt: "Rooted in Faith sanctuary dashboard",
                caption: "Sanctuary Dashboard — Personalized application navigation and study workspace.",
            },
            {
                src: `${import.meta.env.BASE_URL}images/projects/rooted-in-faith/scripture-reader.webp`,
                alt: "Scripture reader with book and chapter navigation",
                caption: "Scripture Reader — Book and chapter navigation, Scripture lookup, and reading preferences.",
            },
            {
                src: `${import.meta.env.BASE_URL}images/projects/rooted-in-faith/login.webp`,
                alt: "Private application login interface",
                caption: "Private Authentication — Dedicated sign-in interface for authorized access.",
            },
            {
                src: `${import.meta.env.BASE_URL}images/projects/rooted-in-faith/mfa-verification.webp`,
                alt: "Multi-factor authentication verification interface",
                caption: "Multi-Factor Authentication — Additional verification before accessing the private workspace.",
            },
            {
                src: `${import.meta.env.BASE_URL}images/projects/rooted-in-faith/settings.webp`,
                alt: "Botanical themes and reading comfort settings",
                caption: "Personalization — Theme selection, typography, and reading comfort preferences.",
            },
        ]
    },


    "roompulse": {
        title: "RoomPulse",
        category: "Collaborative Full-Stack Application",
        status: "Team Project",
        description:
            "A real-time interactive polling application developed collaboratively as a Base Camp group project.",

        technologies: [
            "React",
            "JavaScript",
            "Vite",
            "React Router",
            "Supabase",
            "PostgreSQL",
            "Git"
        ],

        overview:
            "RoomPulse connects organizers and participants through interactive presentations. Organizers create questions, manage live sessions, and view voting results while participants respond from their own devices.",

        architecture:
            "The application combines a React front end with Supabase Authentication, PostgreSQL relational data storage, and Supabase Realtime. Separate organizer, presenter, and participant interfaces support the live polling workflow.",

        contributions: [
            "Collaborated with a teammate on application architecture and development.",
            "Established shared project components and Git feature branch workflows.",
            "Contributed to organizer and participant experiences.",
            "Worked within a shared React and Supabase application architecture."
        ],

        validation: [
            "Completed collaborative Base Camp group project",
            "Presentation and question creation demonstrated",
            "Live session and participant voting demonstrated",
            "Desktop organizer and mobile participant workflows demonstrated",
            "Submitted test vote reflected in the presenter results"
        ],

        reflection:
            "RoomPulse strengthened my experience collaborating within a shared codebase and helped me understand how frontend components, relational databases, authentication, and real-time application behavior work together.",

        images: [
            {
                src: `${import.meta.env.BASE_URL}images/projects/roompulse/dashboard.webp`,
                alt: "RoomPulse organizer dashboard with a sample presentation",
                caption: "Organizer Dashboard — Presentation management."
            },
            {
                src: `${import.meta.env.BASE_URL}images/projects/roompulse/empty-dashboard.webp`,
                alt: "Organizer dashboard before presentations have been created",
                caption: "Empty Dashboard — First-use experience."
            },
            {
                src: `${import.meta.env.BASE_URL}images/projects/roompulse/create-presentation.webp`,
                alt: "Form for creating a new presentation",
                caption: "Presentation Creation — Organizer input workflow."
            },
            {
                src: `${import.meta.env.BASE_URL}images/projects/roompulse/question-management.webp`,
                alt: "Question creation form with four configurable answer choices",
                caption: "Question Management — Dynamic question and answer inputs."
            },
            {
                src: `${import.meta.env.BASE_URL}images/projects/roompulse/session-controls.webp`,
                alt: "Organizer controls displaying an active live polling session",
                caption: "Session Controls — Live session management."
            },
            {
                src: `${import.meta.env.BASE_URL}images/projects/roompulse/participant-join.webp`,
                alt: "Mobile participant session entry form with session code redacted",
                caption: "Participant Access — Mobile session entry."
            },
            {
                src: `${import.meta.env.BASE_URL}images/projects/roompulse/participant-voting.webp`,
                alt: "Mobile participant interface displaying a live multiple-choice question",
                caption: "Participant Voting — Responsive voting experience."
            },
            {
                src: `${import.meta.env.BASE_URL}images/projects/roompulse/presentation-view.webp`,
                alt: "Presenter interface with audience access details redacted and initial results",
                caption: "Presenter View — Audience access and initial polling results."
            },
            {
                src: `${import.meta.env.BASE_URL}images/projects/roompulse/live-results.webp`,
                alt: "Live results displaying a submitted demonstration vote",
                caption: "Live Results — Real-time vote visualization using demonstration data."
            }
        ]
    },


    "library-checkout": {
        title: "Library Checkout",
        category: "Back-End Development",
        status: "Completed Coursework",
        description:
            "A Django-based library management application developed across multiple Base Camp benchmarks.",

        technologies: [
            "Python",
            "Django",
            "SQLite",
            "SQL",
            "Django ORM",
            "HTML",
            "CSS"
        ],

        overview:
            "The Library Checkout System manages books, member records, book availability, and checkout transactions through database-driven web interfaces.",

        architecture:
            "The application uses Django models to represent books and members, the Django ORM for relational queries, views for request processing, reusable templates for server-side rendering, and Django forms for user input.",

        contributions: [
            "Developed relational book and member models.",
            "Implemented Django views and URL routing.",
            "Created reusable templates for database-driven pages.",
            "Implemented forms for adding books, registering members, and processing checkouts.",
            "Implemented book availability filtering and member-specific checkout views."
        ],

        validation: [
            "Django system checks completed without issues",
            "Book and member creation demonstrated",
            "Book checkout operations demonstrated",
            "Available and checked-out book filtering demonstrated",
            "Populated and empty member relationships demonstrated using fictional records"
        ],

        reflection:
            "This coursework strengthened my understanding of server-side development, relational databases, request handling, reusable templates, and form processing. It provided a foundation for developing more complex database-driven applications.",

        images: [
            {
                src: `${import.meta.env.BASE_URL}images/projects/library-checkout/unavailable-books.webp`,
                alt: "Checked-out library books displaying their assigned borrowers",
                caption: "Checked Out Books — Relational data and availability management.",
            },
            {
                src: `${import.meta.env.BASE_URL}images/projects/library-checkout/all-books.webp`,
                alt: "Library catalog displaying available and checked-out books",
                caption: "Library Catalog — Database-driven content rendering.",
            },
            {
                src: `${import.meta.env.BASE_URL}images/projects/library-checkout/available-books.webp`,
                alt: "Filtered list of available library books",
                caption: "Available Books — Django ORM query filtering.",
            },
            {
                src: `${import.meta.env.BASE_URL}images/projects/library-checkout/add-book.webp`,
                alt: "Django form for adding a library book",
                caption: "Add Book — Server-side form processing.",
            },
            {
                src: `${import.meta.env.BASE_URL}images/projects/library-checkout/add-member.webp`,
                alt: "Django form for registering a library member",
                caption: "Add Member — Database record creation.",
            },
            {
                src: `${import.meta.env.BASE_URL}images/projects/library-checkout/checkout.webp`,
                alt: "Checkout form displaying a selected book and library member",
                caption: "Checkout Workflow — Relational database operations.",
            },
            {
                src: `${import.meta.env.BASE_URL}images/projects/library-checkout/member-details.webp`,
                alt: "Sample member details displaying two associated library books",
                caption: "Member Details — Related record retrieval.",
            },
            {
                src: `${import.meta.env.BASE_URL}images/projects/library-checkout/empty-member.webp`,
                alt: "Sample member details displaying no checked-out books",
                caption: "Empty Member State — Handling empty database relationships.",
            },
        ]
    },

    "scripture-companion": {
        title: "Rooted in Faith — Scripture Companion",
        category: "Python Automation & Document Engineering",
        status: "Validated Release",
        description:
            "A navigable digital Scripture companion generated using Python-based document engineering workflows.",

        technologies: [
            "Python", "ReportLab", "PDF Validation"
        ],

        overview:
            "The Scripture Companion demonstrates structured document generation, internal navigation, and integrity validation.",

        architecture:
            "The generation workflow processes structured Scripture data, assembles PDF content, creates navigation destinations, and validates the resulting document.",

        contributions: [
            "Developed a PDF assembly and navigation workflow.",
            "Implemented Scripture integrity validation.",
            "Created reusable document layouts.",
            "Maintained release validation documentation."
        ],

        validation: [
            "40 manual Goodnotes acceptance checks passed",
            "Scripture integrity validation",
            "Layout and navigation verification"
        ],

        reflection:
            "This project demonstrates my interest in reliable automation and the importance of protecting source data integrity during document generation.",

        images: [
            {
                src: `${import.meta.env.BASE_URL}images/projects/scripture-companion/cover.webp`,
                alt: "Rooted in Faith Scripture Companion cover",
                caption: "Cover — Programmatically generated document design.",
            },
            {
                src: `${import.meta.env.BASE_URL}images/projects/scripture-companion/home-navigation.webp`,
                alt: "Interactive Scripture Companion home page",
                caption: "Home — Hyperlinked navigation between major study sections.",
            },
            {
                src: `${import.meta.env.BASE_URL}images/projects/scripture-companion/chapter-navigation.webp`,
                alt: "Genesis chapter selection page",
                caption: "Chapter Navigation — Structured navigation through Scripture.",
            },
            {
                src: `${import.meta.env.BASE_URL}images/projects/scripture-companion/scripture-reader.webp`,
                alt: "Genesis chapter one reading page",
                caption: "Scripture Reader — Structured KJV data and generated reading layouts.",
            },
            {
                src: `${import.meta.env.BASE_URL}images/projects/scripture-companion/biblical-research.webp`,
                alt: "Biblical research study workspace",
                caption: "Biblical Research — Specialized document layouts for Scripture study.",
            },
            {
                src: `${import.meta.env.BASE_URL}images/projects/scripture-companion/template-library.webp`,
                alt: "Scripture Companion template library",
                caption: "Template Library — Reusable study and journaling layouts.",
            },
        ]
    }
};
