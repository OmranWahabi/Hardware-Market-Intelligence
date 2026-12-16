args <- commandArgs(trailingOnly = TRUE)

if (length(args) < 1)
  stop("Usage: Rscript price_analysis.R prices.csv")

data <- read.csv(args[1])
column <- if (length(args) > 1) args[2] else "price"

if (!column %in% names(data))
  stop("Price column not found")

prices <- as.numeric(data[[column]])
prices <- prices[is.finite(prices)]

if (length(prices) < 2)
  stop("At least two valid prices are required")

print(summary(prices))
cat("Standard deviation:", sd(prices), "\n")
