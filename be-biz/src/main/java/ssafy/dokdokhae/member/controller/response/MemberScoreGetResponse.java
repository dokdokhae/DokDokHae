package ssafy.dokdokhae.member.controller.response;

public record MemberScoreGetResponse(
	double totalCapacity,
	double remainingCapacity,
	int completedDisks
){
	private static final int DISK_FULL_CAPACITY = 1440;

	public static MemberScoreGetResponse of(double totalScore) {
		if (totalScore < 0) {
			totalScore = 0;
		}

		double totalCapacity = totalScore;
		double remainingCapacity = totalScore % DISK_FULL_CAPACITY;
		int completedDisks = (int) (totalScore / DISK_FULL_CAPACITY);

		return new MemberScoreGetResponse(totalCapacity, remainingCapacity, completedDisks);
	}
}
