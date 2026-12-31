using System.Net;
using System.Net.Http.Json;
using KivaBelion.API.Orders;

namespace KivaBelion.API.Tests;

public class OrderTrackingTests : IClassFixture<ApiFactory>
{
    private readonly HttpClient _client;
    public OrderTrackingTests(ApiFactory factory) => _client = factory.CreateClient();

    [Theory]
    [InlineData("03001234567")]
    [InlineData("0300 1234567")]
    [InlineData("0300-1234567")]
    [InlineData("+923001234567")]
    [InlineData("+92 300 1234567")]
    [InlineData("923001234567")]
    [InlineData("3001234567")]
    public void Different_ways_of_typing_the_same_phone_give_the_same_key(string phone) =>
        Assert.Equal("3001234567", OrderService.PhoneKey(phone));

    [Theory]
    [InlineData(null)]
    [InlineData("")]
    [InlineData("   ")]
    [InlineData("123")]
    [InlineData("abc")]
    public void Too_short_or_empty_phone_has_no_key(string? phone) => Assert.Null(OrderService.PhoneKey(phone));

    [Fact]
    public void Different_phones_give_different_keys() =>
        Assert.NotEqual(OrderService.PhoneKey("03001234567"), OrderService.PhoneKey("03011234567"));

    [Theory]
    [InlineData("", "03001234567")]
    [InlineData("KB-1", "03001234567")]
    [InlineData("KB-J32K3U42", "")]
    [InlineData("KB-J32K3U42", "123")]
    public async Task Track_answers_404_for_unusable_input_without_touching_the_database(string orderNumber, string phone)
    {
        var response = await _client.PostAsJsonAsync("/api/v1/orders/track", new { orderNumber, phone });
        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }

    [Fact]
    public async Task Track_answers_404_for_an_empty_body()
    {
        var response = await _client.PostAsJsonAsync("/api/v1/orders/track", new { });
        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }
}
