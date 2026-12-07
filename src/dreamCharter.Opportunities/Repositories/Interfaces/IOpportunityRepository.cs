using dreamCharter.Opportunities.Models;

namespace dreamCharter.Opportunities.Repositories.Interfaces
{
    public interface IOpportunityRepository
    {

        Opportunity FindOpportunity(string opportunityId);

        bool DoesOpportunityExist(string opportunityId);

        void AddOpportunity(Opportunity opportunity);

        void UpdateOpportunity(Opportunity opportunity);

        void DeleteOpportunity(Opportunity opportunity);

    }
}
