import React, { useMemo, useState, useEffect, useRef } from "react";

type UserRole = "customer" | "business" | "vendor";

interface GatewayModalProps {
	role: UserRole;
	onConfirm: () => void;
	onCancel: () => void;
	isOpen: boolean;
}

const GatewayModal: React.FC<GatewayModalProps> = ({
	role,
	onConfirm,
	onCancel,
	isOpen,
}) => {
	const isCustomer = role === "customer";

	if (!isOpen) return null;

	return (
		<div className="fixed inset-0 z-50 overflow-y-auto">
			<div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
				{/* Background overlay */}
				<div
					className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
					aria-hidden="true"
					onClick={onCancel} // Add click handler to close on overlay click
				/>

				{/* This element is to trick the browser into centering the modal contents */}
				<span
					className="hidden sm:inline-block sm:h-screen sm:align-middle"
					aria-hidden="true"
				>
					&#8203;
				</span>

				{/* Modal panel */}
				<div className="relative inline-block transform overflow-hidden rounded-lg bg-white text-left align-bottom shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:align-middle">
					<div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
						<div className="sm:flex sm:items-start">
							<div className="mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-amber-100 sm:mx-0 sm:h-10 sm:w-10">
								{isCustomer ? (
									<svg
										className="h-6 w-6 text-amber-600"
										fill="none"
										viewBox="0 0 24 24"
										stroke="currentColor"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M12 6v6m0 0v6m0-6h6m-6 0H6"
										/>
									</svg>
								) : (
									<svg
										className="h-6 w-6 text-amber-600"
										fill="none"
										viewBox="0 0 24 24"
										stroke="currentColor"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
										/>
									</svg>
								)}
							</div>
							<div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
								<h3 className="text-lg font-medium leading-6 text-gray-900">
									{isCustomer ? "Order a Print" : "Access Dashboard"}
								</h3>
								<div className="mt-2">
									<p className="text-sm text-gray-500">
										{isCustomer
											? "You're being redirected to order a custom print. Would you like to continue?"
											: "You're being redirected to your business dashboard. Would you like to continue?"}
									</p>
								</div>
							</div>
						</div>
					</div>
					<div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
						<button
							type="button"
							onClick={(e) => {
								e.stopPropagation();
								onConfirm();
							}}
							className="inline-flex w-full justify-center rounded-md border border-transparent bg-amber-600 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 sm:ml-3 sm:w-auto sm:text-sm"
						>
							{isCustomer ? "Order Now" : "Go to Dashboard"}
						</button>
						<button
							type="button"
							onClick={(e) => {
								e.stopPropagation();
								onCancel();
							}}
							className="mt-3 inline-flex w-full justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-base font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
						>
							Stay Here
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};

export function UserGateway({ children }: { children: React.ReactNode }) {
	const [showModal, setShowModal] = useState(false);
	const [pendingRole, setPendingRole] = useState<UserRole | null>(null);
	const [redirecting, setRedirecting] = useState(false);
	const hasMounted = useRef(false);

	// Read persisted role if available
	const persistedRole = useMemo(() => {
		try {
			const v = localStorage.getItem("pd_user_role") as UserRole | null;
			return v ?? null;
		} catch {
			return null;
		}
	}, []);

	// Show modal on mount if there's a persisted role
	useEffect(() => {
		// Only run this effect once on mount
		if (!hasMounted.current) {
			hasMounted.current = true;

			// Use setTimeout to schedule the state update after the render is complete
			const timer = setTimeout(() => {
				if (persistedRole && !redirecting && !showModal) {
					setPendingRole(persistedRole);
					setShowModal(true);
				}
			}, 0);

			return () => clearTimeout(timer);
		}
	}, []); // Empty dependency array ensures this runs only once on mount

	// Handle persistedRole changes after mount
	useEffect(() => {
		if (hasMounted.current && persistedRole && !redirecting && !showModal) {
			// Use setTimeout to avoid synchronous state update in effect
			const timer = setTimeout(() => {
				setPendingRole(persistedRole);
				setShowModal(true);
			}, 0);

			return () => clearTimeout(timer);
		}
	}, [persistedRole, redirecting, showModal]);

	// Build redirect URL by role
	const getTargetUrl = (role: UserRole) => {
		switch (role) {
			case "customer":
				// Customer app
				return "https://app.printdecore.com";
			case "business":
			case "vendor":
				// Agent/Vendor portal
				return "https://agents.printdecore.com";
			default:
				return "https://app.printdecore.com";
		}
	};

	// Attempt to fetch geolocation and append to URL if possible
	const redirectWithGeo = (
		baseUrl: string,
		onGeo?: (query: string) => void
	) => {
		if (typeof navigator !== "undefined" && "geolocation" in navigator) {
			navigator.geolocation.getCurrentPosition(
				(pos) => {
					const params = new URLSearchParams();
					if (pos.coords?.latitude != null)
						params.set("lat", String(pos.coords.latitude));
					if (pos.coords?.longitude != null)
						params.set("lon", String(pos.coords.longitude));
					onGeo?.(baseUrl + "?" + params.toString());
				},
				() => {
					onGeo?.(baseUrl);
				},
				{ timeout: 1000, maximumAge: 60000, enableHighAccuracy: false }
			);
		} else {
			onGeo?.(baseUrl);
		}
	};

	const handleConfirmRedirect = () => {
		if (redirecting || !pendingRole) return;

		setRedirecting(true);
		setShowModal(false);

		const base = getTargetUrl(pendingRole);
		redirectWithGeo(base, (urlWithGeo) => {
			window.location.assign(urlWithGeo);
		});
	};

	const handleCancelRedirect = () => {
		console.log("Cancel clicked - closing modal");
		setShowModal(false);
		setPendingRole(null);
		window.location.reload();
		// Optionally clear the persisted role if user cancels
		try {
			localStorage.removeItem("pd_user_role");
		} catch {
			// ignore errors
		}
	};

	return (
		<>
			<GatewayModal
				role={pendingRole!}
				onConfirm={handleConfirmRedirect}
				onCancel={handleCancelRedirect}
				isOpen={showModal && pendingRole !== null}
			/>
			{children}
		</>
	);
}
