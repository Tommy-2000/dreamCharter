using dreamCharter.Opportunities.Models;

namespace dreamCharter.Opportunities.Repositories.Interfaces
{
    public interface IDocumentRepository
    {

        Document Find(string documentId);

        IEnumerable<Document> FindAll();

        bool DoesDocumentExist(string documentId);

        void AddDocument(Document document);

        void UpdateDocument(Document document);

        void DeleteDocument(Document document);

    }
}
