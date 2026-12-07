using System.Runtime.InteropServices;

namespace dreamCharter.Opportunities.Models
{


    public enum DocumentType
    {
        WORD,
        PDF,
        POWERPOINT,
        EXCEL,
    }

    public record Document(string documentId, string documentTitle, string documentDescription, DocumentType documentType, string documentAuthor, double documentSizeInMb, DateTime documentCreated, DateTime documentEdited);
}
