namespace LendingDesk;

public sealed record Loan(string Record, string Title, string Member, DateTimeOffset Due, int Renewals);
public sealed class LoanList
{
    private LoanList() { }
    public IReadOnlyList<Loan> Loans { get; private init; } = [];
    public bool MayRenew { get; private init; }
    public static LoanList Of(IEnumerable<Loan> loans, bool mayRenew) => new() { Loans = loans.ToArray(), MayRenew = mayRenew };
}

public interface ILoanDesk
{
    Task<LoanList> ListAsync(string? member, CancellationToken cancellationToken = default);
    Task<Loan> LendAsync(string title, string member, CancellationToken cancellationToken = default);
    Task<Loan> RenewAsync(string record, CancellationToken cancellationToken = default);
}

public sealed class LoanDesk(TimeProvider time) : ILoanDesk
{
    private readonly List<Loan> _loans = [];
    public Task<LoanList> ListAsync(string? member, CancellationToken cancellationToken = default)
    {
        lock (_loans) return Task.FromResult(LoanList.Of(_loans.Where(l => member is null || l.Member == member), mayRenew: true));
    }
    public Task<Loan> LendAsync(string title, string member, CancellationToken cancellationToken = default)
    {
        lock (_loans)
        {
            var loan = new Loan("L-" + (1000 + _loans.Count + 1), title, member, time.GetUtcNow().AddDays(21), 0);
            _loans.Add(loan);
            return Task.FromResult(loan);
        }
    }
    public Task<Loan> RenewAsync(string record, CancellationToken cancellationToken = default)
    {
        lock (_loans)
        {
            var i = _loans.FindIndex(l => l.Record == record);
            _loans[i] = _loans[i] with { Due = _loans[i].Due.AddDays(21), Renewals = _loans[i].Renewals + 1 };
            return Task.FromResult(_loans[i]);
        }
    }
}
