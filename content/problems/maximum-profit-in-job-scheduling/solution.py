from bisect import bisect_right

def job_scheduling(start, end, profit):
    jobs=sorted(zip(start,end,profit),key=lambda job:job[1]); ends=[job[1] for job in jobs]
    dp=[0]*(len(jobs)+1)
    for i,(job_start,_,job_profit) in enumerate(jobs,1):
        prior=bisect_right(ends,job_start,0,i-1)
        dp[i]=max(dp[i-1],job_profit+dp[prior])
    return dp[-1]
