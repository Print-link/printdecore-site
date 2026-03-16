// const url = "https://api.printdecore.com/api";
const url = "http://localhost:4000/api"

export interface CreateManagerData {
	firstName: string;
	lastName: string;
	email: string;
	password: string;
	phoneNumber?: string;
}

export const registerManager = async (payload: CreateManagerData) => {
	try {
		const response = await fetch(`${url}/auth/register`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(payload),
		});

		if (!response.ok) {
			const errorData = await response.json();
			throw new Error(errorData.message || "Failed to register manager");
		}

		const data = await response.json();
		return data;
	} catch (error) {
		if (error instanceof Error) {
			throw new Error(error.message);
		}
		throw new Error("An unexpected error occurred");
	}
};
