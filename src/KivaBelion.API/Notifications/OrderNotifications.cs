using System.Globalization;
using System.Net;
using System.Net.Mail;
using System.Text;
using Microsoft.Extensions.Options;

namespace KivaBelion.API.Notifications;

public sealed record OrderNotificationLine(string Name, int Quantity);

/// <summary>What the shop owner is told about a new order. Deliberately no street address and no email address.</summary>
public sealed record OrderNotification(
    string OrderNumber,
    bool IsTest,
    string PaymentMethod,
    string CustomerName,
    string Phone,
    string City,
    decimal Total,
    IReadOnlyList<OrderNotificationLine> Items);

public interface IOrderNotifier
{
    /// <summary>Starts sending in the background and returns at once. Never throws: a failed email must never fail an order.</summary>
    void NotifyNewOrder(OrderNotification notification);
}

/// <summary>Settings from "Notifications:Email". The password is a secret: set it as an environment variable, never in a file.</summary>
public sealed class EmailNotificationOptions
{
    public bool Enabled { get; set; }
    public string Host { get; set; } = "smtp.gmail.com";
    public int Port { get; set; } = 587;
    public string? Username { get; set; }
    public string? Password { get; set; }
    public string? To { get; set; }
    public string? From { get; set; }
    public string AdminUrl { get; set; } = "https://admin.kivabelion.com";

    public bool IsUsable =>
        Enabled
        && !string.IsNullOrWhiteSpace(Host)
        && !string.IsNullOrWhiteSpace(Username)
        && !string.IsNullOrWhiteSpace(Password)
        && !string.IsNullOrWhiteSpace(To);
}

public static class OrderNotificationMessage
{
    public static string Subject(OrderNotification n) =>
        (n.IsTest ? "[TEST] " : "")
        + "New order " + OneLine(n.OrderNumber, 30)
        + " - PKR " + n.Total.ToString("N0", CultureInfo.InvariantCulture)
        + " - " + OneLine(n.City, 60);

    public static string Body(OrderNotification n, string adminUrl)
    {
        var sb = new StringBuilder();
        sb.AppendLine(n.IsTest ? "New TEST order on Kiva Belion" : "New order on Kiva Belion");
        sb.AppendLine();
        sb.AppendLine("Order:   " + OneLine(n.OrderNumber, 30));
        sb.AppendLine("Total:   PKR " + n.Total.ToString("N0", CultureInfo.InvariantCulture));
        sb.AppendLine("Payment: " + (n.PaymentMethod == "AdvancePayment"
            ? "Advance payment - wait for the customer's transfer, check your Raqami account, then mark it received in the admin panel"
            : "Cash on delivery"));
        sb.AppendLine();
        sb.AppendLine("Items:");
        foreach (var item in n.Items)
            sb.AppendLine(" - " + OneLine(item.Name, 80) + " x" + item.Quantity.ToString(CultureInfo.InvariantCulture));
        sb.AppendLine();
        sb.AppendLine("Customer: " + OneLine(n.CustomerName, 100));
        sb.AppendLine("Phone:    " + OneLine(n.Phone, 40));
        sb.AppendLine("City:     " + OneLine(n.City, 60));
        sb.AppendLine();
        sb.AppendLine("Full details and status: " + adminUrl);
        return sb.ToString();
    }

    // Customer-typed text goes into the email: flatten line breaks so nobody can inject extra header lines, and cap the length.
    private static string OneLine(string? value, int max)
    {
        var s = (value ?? "").Replace('\r', ' ').Replace('\n', ' ').Replace('\t', ' ').Trim();
        return s.Length <= max ? s : s[..max];
    }
}

/// <summary>Sends one plain-text email per new order through an SMTP server (Gmail by default).</summary>
public sealed class EmailOrderNotifier(IOptions<EmailNotificationOptions> options, ILogger<EmailOrderNotifier> logger) : IOrderNotifier
{
    public void NotifyNewOrder(OrderNotification notification)
    {
        try
        {
            var o = options.Value;
            if (!o.IsUsable) return;
            _ = Task.Run(() => SendAsync(o, notification));
        }
        catch (Exception ex)
        {
            logger.LogWarning(ex, "Could not start the new-order email for {OrderNumber}.", notification.OrderNumber);
        }
    }

    private async Task SendAsync(EmailNotificationOptions o, OrderNotification n)
    {
        try
        {
            using var client = new SmtpClient(o.Host, o.Port)
            {
                EnableSsl = true,
                DeliveryMethod = SmtpDeliveryMethod.Network,
                UseDefaultCredentials = false,
                Credentials = new NetworkCredential(o.Username, o.Password),
                Timeout = 20000,
            };
            var from = string.IsNullOrWhiteSpace(o.From) ? o.Username! : o.From;
            using var message = new MailMessage(from, o.To!)
            {
                Subject = OrderNotificationMessage.Subject(n),
                Body = OrderNotificationMessage.Body(n, o.AdminUrl),
                SubjectEncoding = Encoding.UTF8,
                BodyEncoding = Encoding.UTF8,
            };
            await client.SendMailAsync(message);
            logger.LogInformation("New-order email sent for {OrderNumber}.", n.OrderNumber);
        }
        catch (Exception ex)
        {
            // The order is already saved; only the email failed. The password is never logged.
            logger.LogWarning(ex, "New-order email failed for {OrderNumber}.", n.OrderNumber);
        }
    }
}
