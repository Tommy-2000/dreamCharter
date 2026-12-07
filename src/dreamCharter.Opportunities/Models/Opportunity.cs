using System.Runtime.InteropServices;

namespace dreamCharter.Opportunities.Models
{

    public enum OpportunityType
    {
        GRADUATE_SCHEME,
        STUDENT_PLACEMENT,
        APPRENTICESHIP,
        WORK_EXPERIENCE
    }

    public record Opportunity(string opportunityId, string opportunityTitle, string opportunityDescription, OpportunityType opportunityType, double salary, DateTime datePosted, DateTime dateUpdated, Company company, string recruiter);
}
