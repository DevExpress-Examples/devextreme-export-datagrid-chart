using System.Collections.Generic;

namespace ASP_NET_Core.Models;

public static class DemoData {
    public static List<Employee> Employees { get; } =
    [
        new() { ID = 1, FirstName = "John", LastName = "Heart", Position = "CEO", State = "California", City = "Los Angeles" },
        new() { ID = 2, FirstName = "Olivia", LastName = "Peyton", Position = "Sales Assistant", State = "California", City = "Los Angeles" },
        new() { ID = 3, FirstName = "Robert", LastName = "Reagan", Position = "CMO", State = "Arkansas", City = "Bentonville" },
        new() { ID = 4, FirstName = "Greta", LastName = "Sims", Position = "HR Manager", State = "Georgia", City = "Atlanta" },
        new() { ID = 5, FirstName = "Brett", LastName = "Wade", Position = "IT Manager", State = "Idaho", City = "Boise" },
        new() { ID = 6, FirstName = "Sandra", LastName = "Johnson", Position = "Controller", State = "Utah", City = "Beaver" },
        new() { ID = 7, FirstName = "Kevin", LastName = "Carter", Position = "Shipping Manager", State = "California", City = "San Diego" },
        new() { ID = 8, FirstName = "Cynthia", LastName = "Stanwick", Position = "HR Assistant", State = "Arkansas", City = "Little Rock" },
        new() { ID = 9, FirstName = "Kent", LastName = "Samuelson", Position = "Ombudsman", State = "Missouri", City = "St. Louis" },
        new() { ID = 10, FirstName = "Taylor", LastName = "Riley", Position = "Network Admin", State = "California", City = "San Jose" }
    ];

    public static List<StateProductData> StateProducts { get; } =
    [
        new() { State = "Illinois", Year1998 = 423.721m, Year2001 = 476.851m, Year2004 = 528.904m },
        new() { State = "Indiana", Year1998 = 178.719m, Year2001 = 195.769m, Year2004 = 227.271m },
        new() { State = "Michigan", Year1998 = 308.845m, Year2001 = 335.793m, Year2004 = 372.576m },
        new() { State = "Ohio", Year1998 = 348.555m, Year2001 = 374.771m, Year2004 = 418.258m },
        new() { State = "Wisconsin", Year1998 = 160.274m, Year2001 = 182.373m, Year2004 = 211.727m }
    ];
}