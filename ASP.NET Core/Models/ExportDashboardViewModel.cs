using System.Collections.Generic;

namespace ASP_NET_Core.Models;

public class ExportDashboardViewModel {
    public List<Employee> Employees { get; set; } = [];
    public List<StateProductData> ChartData { get; set; } = [];
}