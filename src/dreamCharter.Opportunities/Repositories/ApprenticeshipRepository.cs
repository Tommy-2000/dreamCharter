using dreamCharter.Opportunities.Models;
using dreamCharter.Opportunities.Repositories.Interfaces;

namespace dreamCharter.Opportunities.Repositories
{
    public class ApprenticeshipRepository : IOpportunityRepository

    {
        public ApprenticeshipRepository()
        {

        }

        public void AddOpportunity(Opportunity opportunity)
        {
            throw new NotImplementedException();
        }

        public void DeleteOpportunity(Opportunity opportunity)
        {
            throw new NotImplementedException();
        }

        public bool DoesOpportunityExist(string opportunityId)
        {
            throw new NotImplementedException();
        }

        public Opportunity FindOpportunity(string opportunityId)
        {
            throw new NotImplementedException();
        }

        public IEnumerable<Opportunity> FindAll()
        {
            throw new NotImplementedException();
        }

        public void UpdateOpportunity(Opportunity opportunity)
        {
            throw new NotImplementedException();
        }
    }
}
