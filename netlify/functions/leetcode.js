// Netlify Serverless Function — LeetCode GraphQL Proxy
// Runs server-side: no CORS, no rate-limiting from browser

const LEETCODE_USERNAME = 'Subham_Mallick_100'

const GQL_QUERY = `
  query getUserStats($username: String!) {
    matchedUser(username: $username) {
      submitStats {
        acSubmissionNum {
          difficulty
          count
          submissions
        }
        totalSubmissionNum {
          difficulty
          count
          submissions
        }
      }
      profile {
        ranking
      }
    }
    allQuestionsCount {
      difficulty
      count
    }
  }
`

exports.handler = async () => {
  try {
    const response = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Referer': 'https://leetcode.com',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Origin': 'https://leetcode.com',
      },
      body: JSON.stringify({
        query: GQL_QUERY,
        variables: { username: LEETCODE_USERNAME },
      }),
    })

    if (!response.ok) {
      throw new Error(`LeetCode GraphQL responded with ${response.status}`)
    }

    const { data, errors } = await response.json()

    if (errors || !data || !data.matchedUser) {
      throw new Error('Invalid data from LeetCode API')
    }

    const acStats = data.matchedUser.submitStats.acSubmissionNum
    const totalStats = data.matchedUser.submitStats.totalSubmissionNum
    const allQ = data.allQuestionsCount

    const getCount = (arr, diff) => (arr.find((x) => x.difficulty === diff) || {}).count || 0
    const getSubmissions = (arr, diff) => (arr.find((x) => x.difficulty === diff) || {}).submissions || 0

    const totalSolved = getCount(acStats, 'All')
    const easySolved = getCount(acStats, 'Easy')
    const mediumSolved = getCount(acStats, 'Medium')
    const hardSolved = getCount(acStats, 'Hard')

    const totalAccepted = getSubmissions(acStats, 'All')
    const totalSubmissions = getSubmissions(totalStats, 'All')
    const acceptanceRate = totalSubmissions > 0
      ? parseFloat(((totalAccepted / totalSubmissions) * 100).toFixed(2))
      : 93.25

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 's-maxage=300, stale-while-revalidate=60',
      },
      body: JSON.stringify({
        totalSolved,
        totalQuestions: getCount(allQ, 'All'),
        easySolved,
        totalEasy: getCount(allQ, 'Easy'),
        mediumSolved,
        totalMedium: getCount(allQ, 'Medium'),
        hardSolved,
        totalHard: getCount(allQ, 'Hard'),
        acceptanceRate,
        ranking: data.matchedUser.profile.ranking,
      }),
    }
  } catch (err) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: err.message }),
    }
  }
}
