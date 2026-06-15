from tools.data_loader import *

master_df = load_master_data()

trade_df = load_trade_data()

trade_summary = load_trade_summary()

rbi_df = load_rbi_data()

print(master_df.shape)

print(trade_df.shape)

print(trade_summary.shape)

print(rbi_df.shape)