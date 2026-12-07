using System.Runtime.InteropServices;

namespace dreamCharter.Opportunities.Models
{

    public record Company(string companyId, string companyName, string companyDescription, string companyIndustry, double employeeSize);
}
