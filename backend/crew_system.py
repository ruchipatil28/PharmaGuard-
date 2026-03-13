from crewai import Agent, Task, Crew

expiry_agent = Agent(
    role="Expiry Monitoring Agent",
    goal="Identify medicines nearing expiry",
    backstory="Expert in pharmaceutical stock monitoring"
)

alert_agent = Agent(
    role="Alert Agent",
    goal="Notify users about expiring medicines"
)

restock_agent = Agent(
    role="Restock Agent",
    goal="Suggest restocking quantities"
)

expiry_task = Task(
    description="Check medicines expiring within 30 days",
    agent=expiry_agent
)

alert_task = Task(
    description="Generate alerts for expiring medicines",
    agent=alert_agent
)

restock_task = Task(
    description="Recommend reorder quantities",
    agent=restock_agent
)

crew = Crew(
    agents=[expiry_agent, alert_agent, restock_agent],
    tasks=[expiry_task, alert_task, restock_task]
)

def run_agents():

    result = crew.kickoff()

    return result