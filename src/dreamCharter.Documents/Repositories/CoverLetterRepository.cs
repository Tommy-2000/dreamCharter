using dreamCharter.Opportunities.Models;
using dreamCharter.Opportunities.Repositories.Interfaces;

namespace dreamCharter.Opportunities.Repositories
{
    public class CoverLetterRepository : IDocumentRepository

    {
        public CoverLetterRepository()
        {

        }

        public Document Find(string documentId)
        {
            throw new NotImplementedException();
        }

        IEnumerable<Document> IDocumentRepository.FindAll()
        {
            throw new NotImplementedException();
        }

        public bool DoesDocumentExist(string documentId)
        {
            throw new NotImplementedException();
        }

        public void AddDocument(Document document)
        {
            throw new NotImplementedException();
        }

        public void UpdateDocument(Document document)
        {
            throw new NotImplementedException();
        }

        public void DeleteDocument(Document document)
        {
            throw new NotImplementedException();
        }
    }
}
