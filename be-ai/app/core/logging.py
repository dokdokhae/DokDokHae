import logging
import sys

logger = logging.getLogger("be-ai")
logger.setLevel(logging.INFO)

# 콘솔 핸들러 추가
ch = logging.StreamHandler(sys.stdout)
ch.setLevel(logging.INFO)

# 포맷 설정
formatter = logging.Formatter("[%(asctime)s] [%(levelname)s] %(message)s")
ch.setFormatter(formatter)

# 로거에 핸들러 등록
if not logger.hasHandlers():
    logger.addHandler(ch)
