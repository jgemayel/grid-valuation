const font = "'Inter', -apple-system, sans-serif";
const serif = "'Georgia', serif";
function Section({n,title,children}){return(<div style={{marginBottom:48}}><div style={{display:"flex",alignItems:"baseline",gap:12,marginBottom:16,borderBottom:"1px solid #DDD",paddingBottom:8}}><span style={{fontSize:13,color:"#AAA",fontFamily:font,fontWeight:600}}>{n}</span><h2 style={{fontSize:22,fontWeight:400,color:"#111",margin:0,fontFamily:serif}}>{title}</h2></div>{children}</div>);}
function P({children}){return <p style={{fontSize:14,lineHeight:1.8,color:"#666",margin:"0 0 14px 0",fontFamily:font,fontWeight:400}}>{children}</p>;}
function Sub({children}){return <p style={{fontSize:12,fontWeight:600,color:"#999",textTransform:"uppercase",letterSpacing:1,margin:"20px 0 8px 0",fontFamily:font}}>{children}</p>;}
function T({headers,rows}){return(<div style={{overflowX:"auto",marginBottom:24}}><table style={{width:"100%",borderCollapse:"collapse",fontSize:13,fontFamily:font}}><thead><tr style={{borderBottom:"2px solid #333"}}>{headers.map((h,i)=><th key={i} style={{padding:"8px 10px",color:"#333",fontWeight:600,textAlign:i===0?"left":"right",fontSize:11,letterSpacing:0.5,textTransform:"uppercase"}}>{h}</th>)}</tr></thead><tbody>{rows.map((r,ri)=><tr key={ri} style={{borderBottom:"1px solid #E5E5E0",background:r.em?"#F5F5F0":undefined}}>{r.c.map((c,ci)=><td key={ci} style={{padding:"7px 10px",textAlign:ci===0?"left":"right",color:r.em?"#111":"#555",fontWeight:r.em?600:400}}>{c}</td>)}</tr>)}</tbody></table></div>);}

export default function Memo(){
  return (
    <div style={{background:"#FAFAF8",minHeight:"100vh",fontFamily:serif}}>
      <div style={{maxWidth:780,margin:"0 auto",padding:"48px 24px"}}>
        {/* Header */}
        <div style={{textAlign:"center",marginBottom:48}}>
          <p style={{fontSize:11,letterSpacing:4,color:"#AAA",textTransform:"uppercase",fontFamily:font,marginBottom:20}}>Confidential</p>
          <h1 style={{fontSize:36,fontWeight:400,color:"#111",margin:"0 0 6px 0",letterSpacing:-0.3}}>GRID ETF</h1>
          <p style={{fontSize:15,color:"#888",fontStyle:"italic",margin:"0 0 4px 0"}}>First Trust NASDAQ Clean Edge Smart Grid Infrastructure Index Fund</p>
          <p style={{fontSize:12,color:"#BBB",fontFamily:font,margin:0}}>March 10, 2026 &middot; NASDAQ: GRID &middot; ~$167</p>
        </div>
        <div style={{borderTop:"2px solid #111",borderBottom:"2px solid #111",padding:"16px 0",textAlign:"center",marginBottom:48}}>
          <p style={{fontSize:11,letterSpacing:3,color:"#999",textTransform:"uppercase",fontFamily:font,margin:"0 0 6px 0"}}>Verdict</p>
          <p style={{fontSize:20,fontWeight:400,color:"#111",margin:"0 0 4px 0"}}>Fairly Valued to Slightly Undervalued</p>
          <p style={{fontSize:13,color:"#888",fontFamily:font,margin:0}}>Fair Value Range: $170 - $195 &middot; Current ~$167 &middot; 5Y Total Return Potential: 60-150%+</p>
        </div>

        {/* Layman */}
        <Section n="" title="What This Means in Plain English">
          <P>GRID is an ETF that owns roughly 125 companies involved in building, upgrading, and operating the world's electrical grid infrastructure. Think of it as a bet on the electrification of everything. Every time a new AI data center gets built, every time an EV charger gets installed, every time a solar farm connects to the power network, the companies inside this fund are the ones making it happen.</P>
          <P>The fund's top holdings are industrial heavyweights: Schneider Electric, Eaton, ABB, Johnson Controls, and National Grid. These are not speculative startups. They are large, profitable companies with decades of operating history, real revenue, and growing dividends. The fund trades at roughly 22x earnings, which is a reasonable premium for a sector growing at 12-15% annually.</P>
          <P>The investment thesis is straightforward. Global electricity demand is accelerating due to AI data centers (which consume enormous power), electric vehicles, heat pumps replacing gas furnaces, and the broader shift from fossil fuels to electrified systems. The existing grid infrastructure in most countries is aging and inadequate. Governments worldwide are pouring hundreds of billions into modernization. This creates a long, visible runway of spending that flows directly to the companies in this fund.</P>
          <P>The risk? Valuation compression if growth disappoints, or a broader market selloff that takes industrials down. But the secular tailwinds here are real and structural, not speculative. This is not a "hope" trade. It is a "follow the capital expenditure" trade.</P>
        </Section>

        <Section n="01" title="Fund Overview">
          <P>GRID tracks the NASDAQ Clean Edge Smart Grid Infrastructure Index, holding companies engaged in electric grid operations, smart meters, energy storage, power management, and enabling software. The fund has been one of the strongest-performing thematic ETFs, outperforming the S&P 500 by roughly 60% over the past five years.</P>
          <T headers={["Metric","Value"]} rows={[
            {c:["Price (Mar 10, 2026)","~$167"]},
            {c:["AUM","$7.8B"]},
            {c:["Holdings","~125 companies"]},
            {c:["Expense Ratio","0.56%"]},
            {c:["P/E Ratio","~22x"]},
            {c:["Dividend Yield","~1.0%"]},
            {c:["52-Week Range","$99.78 - $179.35"]},
            {c:["Inception","November 2009"]},
            {c:["Avg Annual Return (Inception)","12.4%"],em:true},
          ]} />
        </Section>

        <Section n="02" title="Top Holdings">
          <P>The portfolio is concentrated in large-cap industrial and utility companies with significant smart grid exposure. The top 10 holdings represent roughly 56% of assets. Geographic exposure is global, with significant European weighting (~40%) through names like Schneider Electric, ABB, and National Grid.</P>
          <T headers={["Holding","Weight","Sector","P/E","Revenue Growth"]} rows={[
            {c:["ABB Ltd","8.7%","Electrical Equipment","24x","~8%"]},
            {c:["Johnson Controls","8.6%","Building Tech","22x","~6%"]},
            {c:["National Grid","8.4%","Utility","15x","~5%"]},
            {c:["Schneider Electric","8.0%","Electrical Equipment","28x","~12%"]},
            {c:["Eaton Corp","7.3%","Power Management","32x","~14%"]},
            {c:["Honeywell","4.5%","Diversified Industrial","22x","~5%"]},
            {c:["GE Vernova","3.8%","Power/Grid","26x","~10%"]},
            {c:["Hubbell Inc","3.5%","Electrical Products","28x","~9%"]},
            {c:["Quanta Services","3.2%","Grid Construction","22x","~15%"]},
            {c:["AMSC","~1%","Power Electronics","45x","~25%"],em:true},
          ]} />
          <P>The weighted average earnings growth for the portfolio is approximately 12-14% annually, driven by AI data center buildouts and grid modernization spending. Companies like Eaton, Schneider, and Quanta Services are direct beneficiaries of the $150B+ in U.S. grid investment authorized under various federal programs.</P>
        </Section>

        <Section n="03" title="Earnings & Growth Analysis">
          <P>Unlike a single stock, valuing an ETF requires analyzing the aggregate portfolio fundamentals. GRID's portfolio-weighted P/E of ~22x sits against estimated earnings growth of 12-14% per year, producing a PEG ratio of roughly 1.6-1.8x. That is a reasonable valuation for a portfolio with strong secular tailwinds, not cheap but not stretched either.</P>
          <Sub>Portfolio Aggregate Fundamentals</Sub>
          <T headers={["Metric","GRID","S&P 500","GRID Premium"]} rows={[
            {c:["P/E Ratio","22x","21x","+5%"]},
            {c:["Earnings Growth (Est)","12-14%","8-10%","+40%"]},
            {c:["Revenue Growth (Est)","9-11%","5-7%","+60%"]},
            {c:["PEG Ratio","1.7x","2.3x","-26%"]},
            {c:["Dividend Yield","1.0%","1.3%","-23%"]},
            {c:["ROE (Weighted Avg)","~18%","~19%","-5%"]},
          ]} />
          <P>The key insight: GRID trades at a slight P/E premium to the S&P 500 but offers meaningfully faster growth, resulting in a lower PEG ratio. On a growth-adjusted basis, GRID is actually cheaper than the broad market.</P>
        </Section>

        <Section n="04" title="Fair Value Estimation">
          <P>We estimate fair value using an earnings growth model. Starting from the current portfolio EPS of approximately $7.60 (implied by $167 price / 22x P/E), we project 5 years of earnings growth under different assumptions and apply a terminal multiple.</P>
          <T headers={["Assumption","Conservative","Base","Optimistic"]} rows={[
            {c:["Annual EPS Growth","10%","13%","16%"]},
            {c:["2029E Portfolio EPS","$12.24","$14.00","$16.09"]},
            {c:["Terminal P/E","18x","20x","22x"]},
            {c:["Implied 2029 Price","$220","$280","$354"]},
            {c:["+ Cum. Dividends","~$10","~$12","~$14"]},
            {c:["Total 2029 Value","$230","$292","$368"]},
            {c:["5Y Total Return","+38%","+75%","+120%"],em:true},
            {c:["Annualized","6.7%","11.8%","17.1%"],em:true},
          ]} />
          <P>The base case implies GRID roughly doubles your money over 5 years, with an annualized return of nearly 12%. The conservative case (growth disappoints, multiple compresses) still delivers a positive return. The optimistic case (AI supercycle, massive grid spending) produces 120%+ returns.</P>
          <Sub>Current Fair Value Range</Sub>
          <P>Discounting the base case 2029 value back at a 9% required return, the present fair value is approximately $185-$195. At $167, GRID trades at a modest discount of roughly 10-15% to our base case fair value. Not a screaming bargain, but a reasonable entry point with significant secular support.</P>
        </Section>

        <Section n="05" title="Secular Growth Drivers">
          <P>GRID sits at the intersection of several megatrends that are not cyclical fads but structural shifts in how the world produces and consumes energy.</P>
          {[
            ["AI Data Centers","The most powerful near-term catalyst. AI training and inference require enormous electricity. A single large data center can consume 100+ MW, equivalent to a small city. Microsoft, Google, Amazon, and Meta are collectively spending $200B+ on data center capex. Every one of those facilities needs grid connections, power management, transformers, and switchgear. Eaton, Schneider, and ABB are the primary suppliers."],
            ["Grid Modernization ($74B to $161B market by 2029)","The global smart grid market is projected to nearly double from $74B in 2024 to $161B by 2029 (16.9% CAGR per MarketsandMarkets). The U.S. alone has authorized $15B+ via FERC Order 1000, plus billions more under the Inflation Reduction Act and Bipartisan Infrastructure Law. Much of the U.S. grid was built in the 1960s and 1970s and is reaching end of life."],
            ["Electric Vehicles","Global EV sales continue to accelerate. Every EV charger, whether residential or commercial, requires grid integration, smart metering, and power management. The V2G (vehicle-to-grid) opportunity adds another layer, turning EVs into distributed energy storage."],
            ["Renewable Integration","Solar and wind generation are intermittent. Integrating them into a stable grid requires advanced distribution management, battery storage coordination, and demand response systems. All of these are core competencies of GRID's holdings."],
            ["Global Electrification","Heat pumps replacing gas furnaces, industrial electrification, cooking electrification in developing nations. The IEA projects global electricity demand growing by 2,600 TWh by 2030. The grid must expand and modernize to handle this load."],
          ].map(([t,d],i) => (
            <div key={i} style={{marginBottom:16}}>
              <p style={{fontSize:13,fontWeight:600,color:"#333",margin:"0 0 4px 0",fontFamily:font}}>{t}</p>
              <p style={{fontSize:13,color:"#888",lineHeight:1.65,margin:0,fontFamily:font}}>{d}</p>
            </div>
          ))}
        </Section>

        <Section n="06" title="Historical Performance">
          <T headers={["Year","GRID Return","S&P 500","Outperformance"]} rows={[
            {c:["2020","+48.8%","+18.4%","+30.4%"],em:true},
            {c:["2021","+27.6%","+28.7%","-1.1%"]},
            {c:["2022","-13.9%","-18.1%","+4.2%"]},
            {c:["2023","+21.6%","+26.3%","-4.7%"]},
            {c:["2024","+15.2%","+25.0%","-9.8%"]},
            {c:["2025","+29.7%","+20.5%","+9.2%"],em:true},
            {c:["Inception Avg","12.4%/yr","~11%/yr","+1.4%/yr"]},
          ]} />
          <P>GRID has outperformed the S&P 500 modestly over its life, with notably strong performance during periods of elevated infrastructure spending and clean energy focus. It underperformed during the 2024 AI/tech rally but recovered sharply in 2025 as the "AI power demand" narrative took hold.</P>
        </Section>

        <Section n="07" title="Key Risks">
          {[
            ["Valuation Risk","At 22x earnings, the fund is pricing in strong growth. If earnings growth decelerates to 6-8% (a normal industrial rate), the multiple could compress to 16-18x, implying 15-20% downside."],
            ["Interest Rate Sensitivity","Many holdings are capital-intensive industrials. Higher-for-longer interest rates increase their cost of capital and can compress multiples."],
            ["Policy Risk","The fund benefits from government spending programs (IRA, IIJA, FERC orders). A change in political priorities or funding cuts could slow the investment cycle."],
            ["Currency Risk","~40% of holdings are non-U.S. (primarily European). A strengthening dollar reduces returns for USD-based investors."],
            ["Concentration","Top 5 holdings are ~41% of the fund. Underperformance by any single major holding disproportionately impacts returns."],
            ["AI Spending Pullback","If hyperscaler capex disappoints or AI revenue monetization stalls, the data center power demand narrative could weaken, taking grid-adjacent stocks down."],
          ].map(([t,d],i) => (
            <div key={i} style={{marginBottom:16}}>
              <p style={{fontSize:13,fontWeight:600,color:"#333",margin:"0 0 4px 0",fontFamily:font}}>{t}</p>
              <p style={{fontSize:13,color:"#888",lineHeight:1.65,margin:0,fontFamily:font}}>{d}</p>
            </div>
          ))}
        </Section>

        <div style={{borderTop:"1px solid #DDD",paddingTop:20,marginTop:20}}>
          <p style={{fontSize:11,color:"#BBB",lineHeight:1.7,fontFamily:font,fontStyle:"italic"}}>This memorandum is for informational and educational purposes only. It does not constitute investment advice. All projections are inherently uncertain. Consult a qualified professional before making investment decisions.</p>
        </div>
      </div>
    </div>
  );
}
