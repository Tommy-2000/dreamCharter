using dreamCharter.Opportunities.Models;

namespace dreamCharter.Opportunities.Repositories.Interfaces
{
    public interface ICompanyRepository
    {

        Company Find(string companyId);

        IEnumerable<Company> FindAll();

        bool DoesCompanyExist(string companyId);

        void AddCompany(Company company);

        void UpdateCompany(Company company);

        void DeleteCompany(Company company);

    }
}
