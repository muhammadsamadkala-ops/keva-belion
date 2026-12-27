using KivaBelion.API.Notifications;
using Microsoft.Extensions.Logging.Abstractions;
using Microsoft.Extensions.Options;

namespace KivaBelion.API.Tests;

public class OrderNotificationTests
{
    private static OrderNotification Sample(bool test = false, string method = "AdvancePayment", string city = "Lahore") =>
        new("KB-ABC12345", test, method, "Ayesha Khan", "0300 1234567", city, 3099m,
            new[] { new OrderNotificationLine("Lady Aura", 1) });

    [Fact]
    public void Subject_has_order_number_total_and_city() =>
        Assert.Equal("New order KB-ABC12345 - PKR 3,099 - Lahore", OrderNotificationMessage.Subject(Sample()));

    [Fact]
    public void Test_orders_are_marked_in_the_subject() =>
        Assert.StartsWith("[TEST] ", OrderNotificationMessage.Subject(Sample(test: true)));

    [Fact]
    public void Line_breaks_in_customer_text_cannot_add_header_lines()
    {
        var subject = OrderNotificationMessage.Subject(Sample(city: "Lahore\r\nBcc: someone@example.com"));
        Assert.DoesNotContain('\r', subject);
        Assert.DoesNotContain('\n', subject);
    }

    [Fact]
    public void Body_lists_items_customer_and_phone()
    {
        var body = OrderNotificationMessage.Body(Sample(), "https://admin.example");
        Assert.Contains("Lady Aura x1", body);
        Assert.Contains("Ayesha Khan", body);
        Assert.Contains("0300 1234567", body);
        Assert.Contains("https://admin.example", body);
    }

    [Fact]
    public void Body_does_not_contain_an_email_address_or_street()
    {
        var body = OrderNotificationMessage.Body(Sample(), "https://admin.example");
        Assert.DoesNotContain("@", body);
    }

    [Fact]
    public void Body_explains_the_payment_method()
    {
        Assert.Contains("Advance payment", OrderNotificationMessage.Body(Sample(method: "AdvancePayment"), "x"));
        Assert.Contains("Cash on delivery", OrderNotificationMessage.Body(Sample(method: "CashOnDelivery"), "x"));
    }

    [Fact]
    public void Options_are_not_usable_until_everything_is_set()
    {
        Assert.False(new EmailNotificationOptions().IsUsable);
        Assert.False(new EmailNotificationOptions { Enabled = true, Username = "a@example.com", To = "a@example.com" }.IsUsable);
        Assert.True(new EmailNotificationOptions { Enabled = true, Username = "a@example.com", Password = "secret", To = "a@example.com" }.IsUsable);
    }

    [Fact]
    public void A_disabled_notifier_does_nothing_and_does_not_throw()
    {
        var notifier = new EmailOrderNotifier(Options.Create(new EmailNotificationOptions()), NullLogger<EmailOrderNotifier>.Instance);
        notifier.NotifyNewOrder(Sample());
    }
}
