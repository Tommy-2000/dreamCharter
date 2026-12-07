using dreamCharter.Opportunities.Models;
using dreamCharter.Opportunities.Repositories.Interfaces;

namespace dreamCharter.Opportunities.Repositories
{
    public class GraduateRepository : IOpportunityRepository

    {

        private List<Opportunity> _graduateOpportunities;

        public GraduateRepository()
        {
            InitialiseData();
        }

        private void InitialiseData()
        {
            _graduateOpportunities = new List<Opportunity>();

            var opportunityA = new Opportunity(opportunityId: "qweqoweqwe", opportunityTitle: "Hello", opportunityDescription: "World", opportunityType: OpportunityType.GRADUATE_SCHEME, salary: 12312, datePosted: DateTime.Now, dateUpdated: DateTime.Now, company: new Company(companyId: "wqqweqweq", companyName: "", companyDescription: "", companyIndustry: "", 340), recruiter: "Hello");

            var opportunityB = new Opportunity(opportunityId: "qweqoweqwe", opportunityTitle: "Hello", opportunityDescription: "World", opportunityType: OpportunityType.GRADUATE_SCHEME, salary: 12312, datePosted: DateTime.Now, dateUpdated: DateTime.Now, company: new Company(companyId: "wqqweqweq", companyName: "", companyDescription: "", companyIndustry: "", 340), recruiter: "Hello");

            var opportunityC = new Opportunity(opportunityId: "qweqoweqwe", opportunityTitle: "Hello", opportunityDescription: "World", opportunityType: OpportunityType.GRADUATE_SCHEME, salary: 12312, datePosted: DateTime.Now, dateUpdated: DateTime.Now, company: new Company(companyId: "wqqweqweq", companyName: "", companyDescription: "", companyIndustry: "", 340), recruiter: "Hello");

            var opportunityD = new Opportunity(opportunityId: "qweqoweqwe", opportunityTitle: "Hello", opportunityDescription: "World", opportunityType: OpportunityType.GRADUATE_SCHEME, salary: 12312, datePosted: DateTime.Now, dateUpdated: DateTime.Now, company: new Company(companyId: "wqqweqweq", companyName: "", companyDescription: "", companyIndustry: "", 340), recruiter: "Hello");

            _graduateOpportunities.AddRange(opportunityA, opportunityB, opportunityC, opportunityD);

        }

        public void AddOpportunity(Opportunity opportunity)
        {
            _graduateOpportunities.Add(opportunity);
        }

        public void DeleteOpportunity(Opportunity opportunity)
        {
            _graduateOpportunities.Remove(opportunity);
        }

        public bool DoesOpportunityExist(string id)
        {
            return _graduateOpportunities.Any(opportunity => opportunity.opportunityId == id);
        }

        public Opportunity FindOpportunity(string id)
        {
            throw new NotImplementedException();
        }

        public void UpdateOpportunity(Opportunity opportunity)
        {
            throw new NotImplementedException();
        }
    }
}
