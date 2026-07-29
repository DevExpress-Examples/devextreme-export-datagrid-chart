using System.Collections.Generic;

namespace ASP_NET_Core.Models;

public static class DemoData {
    public static List<StateProductData> StateProducts { get; } =
    [
        new() { State = "Illinois", Year1998 = 423.721m, Year2001 = 476.851m, Year2004 = 528.904m },
        new() { State = "Indiana", Year1998 = 178.719m, Year2001 = 195.769m, Year2004 = 227.271m },
        new() { State = "Michigan", Year1998 = 308.845m, Year2001 = 335.793m, Year2004 = 372.576m },
        new() { State = "Ohio", Year1998 = 348.555m, Year2001 = 374.771m, Year2004 = 418.258m },
        new() { State = "Wisconsin", Year1998 = 160.274m, Year2001 = 182.373m, Year2004 = 211.727m }
    ];
}