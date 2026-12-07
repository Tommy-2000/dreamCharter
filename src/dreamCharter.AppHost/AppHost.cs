var builder = DistributedApplication.CreateBuilder(args);


// Azure Services

var azureCosmosDb = builder.AddAzureCosmosDB("dreamcharter-cosmos").RunAsEmulator();

var azureRedisCache = builder.AddAzureManagedRedis("dreamcharter-cache").RunAsContainer();

//var azureBlobStorage = builder.AddAzureStorage("dreamcharter-storage").RunAsEmulator().AddBlobs("documents");

//var azureServiceBus = builder.AddAzureServiceBus("dreamcharter-servicebus").RunAsEmulator();

// Azure Service Bus Queues
//azureServiceBus.AddServiceBusQueue("opportunity-applied");
//azureServiceBus.AddServiceBusQueue("message-sent");
//azureServiceBus.AddServiceBusQueue("document-uploaded");
//azureServiceBus.AddServiceBusQueue("user-details-updated");

// Azure Cosmos Db Configuration

var opportunitesDb = azureCosmosDb.AddCosmosDatabase("dreamcharter-opportunites");

var applicationsDb = azureCosmosDb.AddCosmosDatabase("dreamcharter-applications");

var usersDb = azureCosmosDb.AddCosmosDatabase("dreamcharter-users");

// Core Services

var opportunitiesService = builder.AddDotnetProject("dreamcharter-opportunities", "../dreamCharter.Opportunities/dreamCharter.Opportunities.csproj")
    .WithExternalHttpEndpoints().WithHttpHealthCheck().WithReference(azureCosmosDb).WaitFor(azureCosmosDb)/*.WithReference(azureRedisCache)*/;

//var documentsService = builder.AddDotnetProject("dreamcharter-documents", "../dreamCharter.Documents/dreamCharter.Documents.csproj").WithExternalHttpEndpoints().WithHttpHealthCheck().WithReference(azureBlobStorage).WaitFor(azureBlobStorage);

//var messagingService = builder.AddDotnetProject("dreamcharter-messaging", "../dreamCharter.Messaging/dreamCharter.Messaging.csproj").WithExternalHttpEndpoints().WithHttpHealthCheck().WithReference(azureServiceBus).WaitFor(azureServiceBus);

//var usersService = builder.AddDotnetProject("dreamcharter-users", "../dreamCharter.Users/dreamCharter.Users.csproj").WithExternalHttpEndpoints().WithHttpHealthCheck();


// Front-end app -- Run and host after the services are all healthy
var dreamCharterApp = builder.AddJavaScriptApp("dreamcharter-app", "../dreamcharter.app", "start").WithEnvironment("BROWSER", "none").WithHttpEndpoint(3001, targetPort: 8081).WithExternalHttpEndpoints().WaitFor(opportunitiesService)/*.WaitFor(documentsService).WaitFor(messagingService).WaitFor(usersService)*/.WithPnpm().ExcludeFromManifest();

if (builder.ExecutionContext.IsRunMode)
{
    opportunitiesService.WithEnvironment("DREAMCHARTERAPP_URL", dreamCharterApp.GetEndpoint("http"));
    opportunitiesService.WithEnvironment("CORS__ALLOWEDORIGINS", dreamCharterApp.GetEndpoint("http"));
    //documentsService.WithEnvironment("DREAMCHARTERAPP_URL", dreamCharterApp.GetEndpoint("http"));
    //documentsService.WithEnvironment("CORS__ALLOWEDORIGINS", dreamCharterApp.GetEndpoint("http"));
    //messagingService.WithEnvironment("DREAMCHARTERAPP_URL", dreamCharterApp.GetEndpoint("http"));
    //messagingService.WithEnvironment("CORS__ALLOWEDORIGINS", dreamCharterApp.GetEndpoint("http"));
    //usersService.WithEnvironment("DREAMCHARTERAPP_URL", dreamCharterApp.GetEndpoint("http"));
    //usersService.WithEnvironment("CORS__ALLOWEDORIGINS", dreamCharterApp.GetEndpoint("http"));
}
else
{
    var dreamCharterAppUrl = builder.AddParameter("dreamcharterapp-url");

    opportunitiesService.WithEnvironment("DREAMCHARTERAPP_URL", dreamCharterAppUrl);
    //opportunitiesService.WithEnvironment("CORS__ALLOWEDORIGINS", dreamCharterAppUrl);
    //documentsService.WithEnvironment("DREAMCHARTERAPP_URL", dreamCharterAppUrl);
    //documentsService.WithEnvironment("CORS__ALLOWEDORIGINS", dreamCharterAppUrl);
    //messagingService.WithEnvironment("DREAMCHARTERAPP_URL", dreamCharterAppUrl);
    //messagingService.WithEnvironment("CORS__ALLOWEDORIGINS", dreamCharterAppUrl);
    //usersService.WithEnvironment("DREAMCHARTERAPP_URL", dreamCharterAppUrl);
    //usersService.WithEnvironment("CORS__ALLOWEDORIGINS", dreamCharterAppUrl);
}


builder.Build().Run();
