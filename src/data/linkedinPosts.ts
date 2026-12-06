
export interface LinkedInPost {
  id: number;
  day: string;
  title: string;
  description: string;
  images: string[];
  postUrl?: string;
}

export const linkedinPosts: LinkedInPost[] = [
  // COPY THIS TEMPLATE FOR EVERY NEW DAY
  {
    id: 1,
    day: "Day 01 - 16",
    title: "🚀 Starting My Journey into AI Automation!",
    description: `
        I've recently started exploring the world of AI Automation, and I'm excited to share my learning journey here on LinkedIn.
        As a Software Engineering student, I've always been interested in understanding how software can solve real-world problems. Recently, I've become particularly interested in automating repetitive tasks and connecting different applications to build useful workflows.
        I'm currently learning n8n, JavaScript, APIs, webhooks, and how different services communicate with each other.
        So far, I've been exploring:
        🔹 Understanding workflow automation fundamentals.
        🔹 Working with triggers, inputs, actions, and outputs.
        🔹 Connecting applications using APIs and webhooks.
        🔹 Processing and transforming data using JavaScript.
        🔹 Building and testing my first small n8n workflows.

      You can write multiple paragraphs here.
    `,
    images: [
      "/images/linkedin/day-1-17.jpg",
    ],
    postUrl: "",
  },

  {
    id: 2,
    day: "Day 17",
    title: "Processing Multiple Items in n8n",
    description: `
      🚀 Day 17 of My AI Automation Journey
        Another day of learning, building, and understanding how automation workflows handle real-world data!
        Today, I explored processing multiple items in n8n and built a small order-processing workflow to put the concept into practice.
        ⚙️ What I built:
        My workflow uses three nodes:
        Manual Trigger – Starts the workflow.
        Code Node – Uses JavaScript to generate and process five sample customer orders. I used the Run Once for All Items execution mode.
        IF Node – Checks each order's total and routes it based on a condition.
        📊 My business logic:
        I created a simple condition:
        Order total ≥ Rs. 5,000 → True branch
        Order total < Rs. 5,000 → False branch
        The workflow separates the orders into two groups based on their totals.
        💡 What I learned:
        How n8n handles multiple items.
        The difference between processing all items in one Code node execution and processing items individually.
        How to access the current item's data using $json.
        How conditional logic can be applied to individual records.
        One important takeaway: automation isn't just about connecting nodes. Understanding how data flows between them is essential to building reliable workflows.
        I'm continuing to improve my JavaScript, API integration and n8n skills as I work towards building more advanced AI-powered automation systems.
    `,
    images: [
      "/images/linkedin/day-17-1.jpg",
      "/images/linkedin/day-17-2.jpg",
      "/images/linkedin/day-17-3.jpg",
    ],
    postUrl: "",
  },

    {
        id: 3,
        day: "Day 18",
        title: "Filtering & Sorting Data with n8n",
        description: `
        🚀 Day 18 of My AI Automation Journey
        Today, I explored two useful n8n nodes that help organize and process data in automation workflows.
        🔹 Filter Node
        Helps select only the items that meet specific conditions.
        Example: Filtering customer orders with a total value of Rs. 5,000 or more.
        🔹 Sort Node
        Organizes data based on a selected field.
        Example: Sorting customer orders from the highest total value to the lowest.
        💡 What I learned:
        These nodes help make automation workflows more organized and allow businesses to focus on the data that matters.
        I'm continuing to build my understanding of workflow automation, one concept at a time, with n8n.
        `,
        images: [
        "/images/linkedin/day-18-1.jpg",
        "/images/linkedin/day-18-2.jpg",
        "/images/linkedin/day-18-3.jpg",
        "/images/linkedin/day-18-4.jpg",
        ],
        postUrl: "",
    },

      {
        id: 4,
        day: "Day 18 - (1)",
        title: " Merging Data with n8n",
        description: `
        Today, I explored how to combine information from different data sources using the Merge Node in n8n.
        Imagine a business has two separate datasets:
        📋 Customer Data
        Customer ID
        Customer Name
        City
        🛒 Order Data
        Customer ID
        Product
        Order Total
        How can we bring this information together?
        That's where the Merge Node becomes useful!
        💡 I learned about two important approaches:
        🔹 Append: Combines incoming items from multiple inputs into one output.
        🔹 Combine by Matching Fields: Matches records using a shared field, such as customerId, and combines their information.
        For example, matching a customer's details with their corresponding order using the same customer ID.
        🎯 Key takeaway:
        Data doesn't always come from one source. Understanding how to combine related information is an important skill when building real-world business automation workflows.
        `,
        images: [
        "/images/linkedin/day-18(1)-1.jpg",
        "/images/linkedin/day-18(1)-2.jpg",
        "/images/linkedin/day-18(1)-3.jpg",
        "/images/linkedin/day-18(1)-4.jpg",
        "/images/linkedin/day-18(1)-5.jpg",
        ],
        postUrl: "",
    },

      {
        id: 5,
        day: "Day 19",
        title: " Learning Webhooks in n8n!",
        description: `
        Today, I explored how applications communicate with automation workflows using Webhooks.
        I learned how to:
        🔹 Understand how webhooks respond to business events
        🔹 Work with HTTP POST requests
        🔹 Receive JSON data through an n8n Webhook node
        🔹 Understand the difference between Test URLs and Production URLs
        🔹 Access incoming data using n8n expressions
        🔹 Send responses using the Respond to Webhook node
        💡 One important concept I learned:
        Instead of repeatedly checking whether new data is available, a webhook allows an application to send information automatically when an event occurs.
        For example, when a customer places an order, an automation workflow can receive the order details and start processing them.
        My next step: Build and test a complete customer order-receiving workflow.
        I'm continuing to strengthen my skills in JavaScript, APIs, backend development, and n8n to eventually build practical AI-powered automation solutions for businesses.
        One day at a time. One concept at a time. 🚀
        `,
        images: [
        "/images/linkedin/day-19-1.jpg",
        "/images/linkedin/day-19-2.jpg",
        "/images/linkedin/day-19-3.jpg",
        "/images/linkedin/day-19-4.jpg",
        "/images/linkedin/day-19-5.jpg",
        ],
        postUrl: "",
    },

      {
        id: 6,
        day: "Day 20",
        title: "Data Validation and Error Handling in n8n.",
        description: `
        🚀 Day 20 of My AI Automation Journey!
        Today, I explored an important part of building reliable business automations: Data Validation and Error Handling in n8n.
        I learned that receiving data through a webhook isn't enough. Before processing it, we need to make sure the incoming data is valid.
        Here's what I worked on today:
        🔹 Validating incoming customer order data
        🔹 Checking required fields and data types
        🔹 Preventing invalid quantities and prices
        🔹 Using JavaScript in n8n Code nodes
        🔹 Using IF nodes to separate valid and invalid orders
        🔹 Handling errors with appropriate HTTP status codes (200 and 400)
        💡 One important lesson:
        A good automation workflow shouldn't just process the data it receives. It should also know how to handle incorrect or unexpected data.
        I'm continuing to build my knowledge of JavaScript, APIs, webhooks, and n8n, one day at a time.
        My goal is to turn these skills into practical AI automation solutions that help businesses save time and reduce repetitive work.
        📌 20 days completed. Still learning. Still building.
        `,
        images: [
        "/images/linkedin/day-20-1.jpg",
        "/images/linkedin/day-20-2.jpg",
        "/images/linkedin/day-20-3.jpg",
        "/images/linkedin/day-20-4.jpg",
        "/images/linkedin/day-20-5.jpg",
        "/images/linkedin/day-20-6.jpg",
        "/images/linkedin/day-20-7.jpg",
        ],
        postUrl: "",
    },
];
