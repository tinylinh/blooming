import React from "react";
import { View, ScrollView, Text, Image, TouchableOpacity, StyleSheet, } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default (props) => {
	return (
		<SafeAreaView style={styles.container}>
			<ScrollView  style={styles.scrollView}>
				<View style={styles.column}>
					<View style={styles.row}>
						<View >
							<Text style={styles.text}>
								{"Hi Saad Shaikh!!"}
							</Text>
							<Text style={styles.text2}>
								{"Good Morning"}
							</Text>
						</View>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/sk3tzmsh_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image}
						/>
					</View>
					<View style={styles.row2}>
						<View style={styles.column2}>
							<View style={styles.column3}>
								<Text style={styles.text3}>
									{"Check-in with yourself today"}
								</Text>
								<Text style={styles.text4}>
									{"Check your new Level to\nsee how far you have come!"}
								</Text>
							</View>
							<View style={styles.column4}>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/13m7ed23_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image2}
								/>
								<View style={styles.absoluteBox}>
								</View>
							</View>
						</View>
						<View style={styles.column5}>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/lt2t0pj3_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image3}
							/>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/vg9dv87c_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.absoluteImage}
							/>
						</View>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/tp37nb99_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.absoluteImage2}
						/>
					</View>
					<View style={styles.row3}>
						<TouchableOpacity style={styles.button} onPress={()=>alert('Pressed!')}>
							<Text style={styles.text5}>
								{"Well-being"}
							</Text>
						</TouchableOpacity>
						<TouchableOpacity style={styles.button2} onPress={()=>alert('Pressed!')}>
							<Text style={styles.text6}>
								{"Nourishment"}
							</Text>
						</TouchableOpacity>
						<TouchableOpacity style={styles.button3} onPress={()=>alert('Pressed!')}>
							<Text style={styles.text6}>
								{"Rest"}
							</Text>
						</TouchableOpacity>
						<TouchableOpacity style={styles.button4} onPress={()=>alert('Pressed!')}>
							<Text style={styles.text6}>
								{"Calm  "}
							</Text>
						</TouchableOpacity>
					</View>
				</View>
				<View style={styles.column6}>
					<View style={styles.column7}>
						<View style={styles.column8}>
							<View >
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/tl3v383v_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image4}
								/>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/rue8ngb2_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.absoluteImage3}
								/>
							</View>
							<View style={styles.absoluteView}>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/loo6pjd5_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image5}
								/>
							</View>
						</View>
						<View style={styles.row4}>
							<Text style={styles.text7}>
								{"Mon"}
							</Text>
							<Text style={styles.text8}>
								{"Tues"}
							</Text>
							<Text style={styles.text9}>
								{"Wed"}
							</Text>
							<Text style={styles.text10}>
								{"Thurs"}
							</Text>
							<Text style={styles.text11}>
								{"Fri"}
							</Text>
							<Text style={styles.text12}>
								{"Sat"}
							</Text>
							<Text style={styles.text13}>
								{"Sun"}
							</Text>
						</View>
					</View>
					<View style={styles.column9}>
						<View style={styles.column10}>
							<Text style={styles.text14}>
								{"Your Medications"}
							</Text>
							<View style={styles.row5}>
								<View style={styles.column11}>
									<Image
										source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/cd23hov8_expires_30_days.png"}} 
										resizeMode = {"stretch"}
										style={styles.image6}
									/>
									<Text style={styles.text15}>
										{"Mo"}
									</Text>
								</View>
								<View style={styles.column12}>
									<Image
										source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/psp1s5gy_expires_30_days.png"}} 
										resizeMode = {"stretch"}
										style={styles.image6}
									/>
									<Text style={styles.text15}>
										{"Tu"}
									</Text>
								</View>
								<View style={styles.column13}>
									<Image
										source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/ok22p683_expires_30_days.png"}} 
										resizeMode = {"stretch"}
										style={styles.image6}
									/>
									<Text style={styles.text15}>
										{"We"}
									</Text>
								</View>
								<View style={styles.column11}>
									<Image
										source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/n36eu9i0_expires_30_days.png"}} 
										resizeMode = {"stretch"}
										style={styles.image6}
									/>
									<Text style={styles.text15}>
										{"Th"}
									</Text>
								</View>
								<View style={styles.column12}>
									<Image
										source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/odwod8la_expires_30_days.png"}} 
										resizeMode = {"stretch"}
										style={styles.image6}
									/>
									<Text style={styles.text15}>
										{"Fr"}
									</Text>
								</View>
								<View style={styles.column11}>
									<Image
										source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/vdo09ja5_expires_30_days.png"}} 
										resizeMode = {"stretch"}
										style={styles.image6}
									/>
									<Text style={styles.text15}>
										{"Sa"}
									</Text>
								</View>
								<View style={styles.column14}>
									<Image
										source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/5nkqcd2r_expires_30_days.png"}} 
										resizeMode = {"stretch"}
										style={styles.image6}
									/>
									<Text style={styles.text15}>
										{"So"}
									</Text>
								</View>
							</View>
						</View>
						<View style={styles.column15}>
							<View style={styles.column16}>
								<Text style={styles.text16}>
									{"Aspirin"}
								</Text>
								<Text style={styles.text17}>
									{"ASS, 500mg BAYER, überzogene Tabletten"}
								</Text>
							</View>
							<View style={styles.row6}>
								<View >
									<View style={styles.row7}>
										<Image
											source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/ndqr62n6_expires_30_days.png"}} 
											resizeMode = {"stretch"}
											style={styles.image7}
										/>
										<Text style={styles.text17}>
											{"Reminders"}
										</Text>
									</View>
									<Text style={styles.text18}>
										{"6:00, 22:00"}
									</Text>
								</View>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/r4dqu300_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image8}
								/>
							</View>
						</View>
						<View style={styles.column17}>
							<View style={styles.column16}>
								<Text style={styles.text19}>
									{"Vitamins"}
								</Text>
								<Text style={styles.text17}>
									{"Mulitvitamin from Xworks, Capsule"}
								</Text>
							</View>
							<View style={styles.row6}>
								<View >
									<View style={styles.row8}>
										<Image
											source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/tuld052k_expires_30_days.png"}} 
											resizeMode = {"stretch"}
											style={styles.image7}
										/>
										<Text style={styles.text17}>
											{"Reminders"}
										</Text>
									</View>
									<Text style={styles.text20}>
										{"8:00"}
									</Text>
								</View>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/8e7cb0go_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image8}
								/>
							</View>
						</View>
					</View>
					<View style={styles.column18}>
						<View style={styles.view}>
							<Text style={styles.text21}>
								{"Updates"}
							</Text>
						</View>
						<View style={styles.row9}>
							<View style={styles.column19}>
								<View style={styles.column16}>
									<Text style={styles.text22}>
										{"Daily Log"}
									</Text>
									<Text style={styles.text17}>
										{"Tell us how you are today!!"}
									</Text>
								</View>
								<View style={styles.column20}>
									<View style={styles.row7}>
										<Image
											source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/5irrlii4_expires_30_days.png"}} 
											resizeMode = {"stretch"}
											style={styles.image7}
										/>
										<Text style={styles.text17}>
											{"Reminders"}
										</Text>
									</View>
									<Text style={styles.text18}>
										{"6:00, 22:00"}
									</Text>
								</View>
							</View>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/pzt14x5n_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={styles.image9}
							/>
						</View>
					</View>
					<View style={styles.column21}>
						<View style={styles.column10}>
							<Text style={styles.text23}>
								{"Your Symptoms"}
							</Text>
							<View style={styles.row5}>
								<View style={styles.column11}>
									<Image
										source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/ioitvixv_expires_30_days.png"}} 
										resizeMode = {"stretch"}
										style={styles.image6}
									/>
									<Text style={styles.text15}>
										{"Mo"}
									</Text>
								</View>
								<View style={styles.column12}>
									<Image
										source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/cnfam2r1_expires_30_days.png"}} 
										resizeMode = {"stretch"}
										style={styles.image6}
									/>
									<Text style={styles.text15}>
										{"Tu"}
									</Text>
								</View>
								<View style={styles.column13}>
									<Image
										source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/rlpjj3pf_expires_30_days.png"}} 
										resizeMode = {"stretch"}
										style={styles.image6}
									/>
									<Text style={styles.text15}>
										{"We"}
									</Text>
								</View>
								<View style={styles.column11}>
									<Image
										source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/12hwn0aw_expires_30_days.png"}} 
										resizeMode = {"stretch"}
										style={styles.image6}
									/>
									<Text style={styles.text15}>
										{"Th"}
									</Text>
								</View>
								<View style={styles.column12}>
									<Image
										source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/ttpmvj5l_expires_30_days.png"}} 
										resizeMode = {"stretch"}
										style={styles.image6}
									/>
									<Text style={styles.text15}>
										{"Fr"}
									</Text>
								</View>
								<View style={styles.column11}>
									<Image
										source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/4zdrn0b5_expires_30_days.png"}} 
										resizeMode = {"stretch"}
										style={styles.image6}
									/>
									<Text style={styles.text15}>
										{"Sa"}
									</Text>
								</View>
								<View style={styles.column14}>
									<Image
										source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/rs0wby1o_expires_30_days.png"}} 
										resizeMode = {"stretch"}
										style={styles.image6}
									/>
									<Text style={styles.text15}>
										{"So"}
									</Text>
								</View>
							</View>
						</View>
						<View style={styles.column15}>
							<View style={styles.view2}>
								<Text style={styles.text18}>
									{"Headache"}
								</Text>
							</View>
							<View style={styles.row5}>
								<View style={styles.column12}>
									<Text style={styles.text24}>
										{"Date"}
									</Text>
									<Text style={styles.text25}>
										{"20.04.2023"}
									</Text>
								</View>
								<View style={styles.column12}>
									<Text style={styles.text24}>
										{"Time"}
									</Text>
									<Text style={styles.text25}>
										{"16:30 - 18:30"}
									</Text>
								</View>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/eq3feoww_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image10}
								/>
							</View>
						</View>
						<View style={styles.column15}>
							<View style={styles.view2}>
								<Text style={styles.text18}>
									{"Nausea"}
								</Text>
							</View>
							<View style={styles.row5}>
								<View style={styles.column12}>
									<Text style={styles.text24}>
										{"Date"}
									</Text>
									<Text style={styles.text25}>
										{"22.04.2023"}
									</Text>
								</View>
								<View style={styles.column12}>
									<Text style={styles.text24}>
										{"Time"}
									</Text>
									<Text style={styles.text25}>
										{"11:00-16:00"}
									</Text>
								</View>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/ee0u8kon_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image11}
								/>
							</View>
						</View>
						<View style={styles.column17}>
							<View style={styles.view2}>
								<Text style={styles.text18}>
									{"Anxiety"}
								</Text>
							</View>
							<View style={styles.row5}>
								<View style={styles.column12}>
									<Text style={styles.text24}>
										{"Date"}
									</Text>
									<Text style={styles.text25}>
										{"23.04.2023"}
									</Text>
								</View>
								<View style={styles.column12}>
									<Text style={styles.text24}>
										{"Time"}
									</Text>
									<Text style={styles.text25}>
										{"06:00-12:00"}
									</Text>
								</View>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/alyvg6n7_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={styles.image12}
								/>
							</View>
						</View>
					</View>
				</View>
				<View style={styles.row10}>
					<View style={styles.column22}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/6j8qol90_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image13}
						/>
						<Text style={styles.text26}>
							{"Health"}
						</Text>
					</View>
					<View style={styles.column22}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/w5oebvhd_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image14}
						/>
						<Text style={styles.text27}>
							{"Expression"}
						</Text>
					</View>
					<View style={styles.column22}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/9tf9obuk_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image14}
						/>
						<Text style={styles.text27}>
							{"Appointments"}
						</Text>
					</View>
					<View style={styles.column23}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/9csBS2OSxR/d0jiia00_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={styles.image14}
						/>
						<Text style={styles.text27}>
							{"Profile"}
						</Text>
					</View>
				</View>
			</ScrollView>
		</SafeAreaView>
	)
}
const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#FFFFFF",
	},
	absoluteBox: {
		position: "absolute",
		top: 3,
		right: 0,
		left: 0,
		height: 18,
		backgroundColor: "#7B5E4B",
		borderRadius: 7,
	},
	absoluteImage: {
		position: "absolute",
		bottom: -12,
		right: -14,
		borderRadius: 40,
		width: 30,
		height: 30,
	},
	absoluteImage2: {
		position: "absolute",
		top: 0,
		left: 172,
		borderRadius: 40,
		width: 30,
		height: 30,
	},
	absoluteImage3: {
		position: "absolute",
		top: 30,
		right: 0,
		left: 0,
		height: 53,
	},
	absoluteView: {
		position: "absolute",
		top: 0,
		right: 0,
		left: 0,
		alignItems: "center",
	},
	button: {
		flex: 1,
		alignItems: "center",
		backgroundColor: "#F48BA1",
		borderRadius: 128,
		paddingVertical: 6,
		marginRight: 12,
	},
	button2: {
		flex: 1,
		alignItems: "center",
		backgroundColor: "#F5F5F5",
		borderRadius: 128,
		paddingVertical: 6,
		marginRight: 12,
	},
	button3: {
		backgroundColor: "#F5F5F5",
		borderRadius: 128,
		paddingVertical: 6,
		paddingHorizontal: 16,
		marginRight: 12,
	},
	button4: {
		backgroundColor: "#F5F5F5",
		borderRadius: 128,
		paddingVertical: 6,
		paddingHorizontal: 16,
	},
	column: {
		backgroundColor: "#F7F4F2",
		paddingTop: 74,
		marginBottom: 20,
	},
	column2: {
		flex: 1,
		marginTop: 43,
		marginRight: 11,
	},
	column3: {
		marginBottom: 15,
	},
	column4: {
		alignSelf: "flex-start",
		paddingHorizontal: 4,
	},
	column5: {
		flex: 1,
		marginTop: 15,
	},
	column6: {
		paddingTop: 8,
		marginBottom: 19,
		marginHorizontal: 32,
	},
	column7: {
		marginBottom: 19,
	},
	column8: {
		paddingTop: 10,
		marginBottom: 11,
	},
	column9: {
		marginBottom: 29,
		marginHorizontal: 10,
	},
	column10: {
		paddingTop: 7,
		marginBottom: 20,
	},
	column11: {
		flex: 1,
		marginRight: 21,
	},
	column12: {
		flex: 1,
		marginRight: 20,
	},
	column13: {
		flex: 1,
		marginRight: 22,
	},
	column14: {
		flex: 1,
	},
	column15: {
		backgroundColor: "#FFFFFF",
		borderRadius: 32,
		padding: 30,
		marginBottom: 20,
		shadowColor: "#DADADA",
		shadowOpacity: 1,
		shadowOffset: {
		    width: 0,
		    height: 1
		},
		shadowRadius: 3,
		elevation: 3,
	},
	column16: {
		marginBottom: 16,
	},
	column17: {
		backgroundColor: "#FFFFFF",
		borderRadius: 32,
		padding: 30,
		shadowColor: "#DADADA",
		shadowOpacity: 1,
		shadowOffset: {
		    width: 0,
		    height: 1
		},
		shadowRadius: 3,
		elevation: 3,
	},
	column18: {
		marginBottom: 78,
		marginHorizontal: 7,
	},
	column19: {
		flex: 1,
		marginRight: 28,
	},
	column20: {
		alignSelf: "flex-start",
	},
	column21: {
		marginHorizontal: 7,
	},
	column22: {
		flex: 1,
		alignItems: "center",
		marginRight: 17,
	},
	column23: {
		flex: 1,
		alignItems: "center",
	},
	image: {
		width: 39,
		height: 39,
	},
	image2: {
		width: 30,
		height: 24,
	},
	image3: {
		borderRadius: 40,
		width: 175,
		height: 175,
	},
	image4: {
		height: 198,
	},
	image5: {
		width: 21,
		height: 21,
	},
	image6: {
		width: 25,
		height: 25,
		marginBottom: 20,
	},
	image7: {
		width: 12,
		height: 12,
		marginRight: 5,
	},
	image8: {
		width: 44,
		height: 44,
		marginTop: 12,
	},
	image9: {
		width: 84,
		height: 84,
	},
	image10: {
		width: 35,
		height: 48,
	},
	image11: {
		width: 47,
		height: 48,
	},
	image12: {
		width: 39,
		height: 48,
	},
	image13: {
		width: 14,
		height: 20,
		marginBottom: 6,
	},
	image14: {
		width: 24,
		height: 24,
		marginBottom: 6,
	},
	row: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: 4,
		marginHorizontal: 20,
	},
	row2: {
		flexDirection: "row",
		marginBottom: 15,
		marginHorizontal: 16,
	},
	row3: {
		flexDirection: "row",
		alignItems: "center",
		marginBottom: 12,
		marginLeft: 18,
		marginRight: 32,
	},
	row4: {
		flexDirection: "row",
		alignItems: "center",
		marginHorizontal: 16,
	},
	row5: {
		flexDirection: "row",
		alignItems: "center",
	},
	row6: {
		flexDirection: "row",
		justifyContent: "space-between",
	},
	row7: {
		alignSelf: "flex-start",
		flexDirection: "row",
		alignItems: "center",
		marginBottom: 8,
		marginRight: 28,
	},
	row8: {
		alignSelf: "flex-start",
		flexDirection: "row",
		alignItems: "center",
		marginBottom: 8,
	},
	row9: {
		flexDirection: "row",
		backgroundColor: "#FFFFFF",
		borderRadius: 32,
		padding: 30,
		shadowColor: "#DADADA",
		shadowOpacity: 1,
		shadowOffset: {
		    width: 0,
		    height: 1
		},
		shadowRadius: 3,
		elevation: 3,
	},
	row10: {
		flexDirection: "row",
		alignItems: "center",
		backgroundColor: "#FFFFFF",
		paddingVertical: 16,
		paddingHorizontal: 20,
	},
	scrollView: {
		flex: 1,
		backgroundColor: "#F7F4F2",
		borderColor: "#000000",
		borderRadius: 40,
		borderWidth: 1,
		shadowColor: "#00000040",
		shadowOpacity: 0.3,
		shadowOffset: {
		    width: 0,
		    height: 4
		},
		shadowRadius: 4,
		elevation: 4,
	},
	text: {
		color: "#9E9E9E",
		fontSize: 10,
		fontWeight: "bold",
		marginBottom: 4,
		marginRight: 20,
	},
	text2: {
		color: "#424242",
		fontSize: 14,
		fontWeight: "bold",
	},
	text3: {
		color: "#212121",
		fontSize: 24,
		fontWeight: "bold",
		width: 161,
	},
	text4: {
		color: "#5F5F5F",
		fontSize: 12,
		marginLeft: 2,
		width: 173,
	},
	text5: {
		color: "#FFFFFF",
		fontSize: 10,
		fontWeight: "bold",
	},
	text6: {
		color: "#9E9E9E",
		fontSize: 10,
	},
	text7: {
		color: "#444459",
		fontSize: 12,
		textAlign: "center",
		marginRight: 20,
		flex: 1,
	},
	text8: {
		color: "#444459",
		fontSize: 12,
		textAlign: "center",
		marginRight: 19,
		flex: 1,
	},
	text9: {
		color: "#444459",
		fontSize: 12,
		textAlign: "center",
		marginRight: 16,
		flex: 1,
	},
	text10: {
		color: "#444459",
		fontSize: 12,
		textAlign: "center",
		marginRight: 24,
		flex: 1,
	},
	text11: {
		color: "#444459",
		fontSize: 12,
		marginRight: 29,
	},
	text12: {
		color: "#444459",
		fontSize: 12,
		marginRight: 25,
	},
	text13: {
		color: "#444459",
		fontSize: 12,
		textAlign: "center",
		flex: 1,
	},
	text14: {
		color: "#003F5F",
		fontSize: 24,
		marginBottom: 27,
	},
	text15: {
		color: "#003F5F",
		fontSize: 18,
	},
	text16: {
		color: "#003F5F",
		fontSize: 18,
		fontWeight: "bold",
		marginBottom: 8,
		marginRight: 71,
	},
	text17: {
		color: "#003F5F",
		fontSize: 10,
	},
	text18: {
		color: "#003F5F",
		fontSize: 18,
		fontWeight: "bold",
	},
	text19: {
		color: "#003F5F",
		fontSize: 18,
		fontWeight: "bold",
		marginBottom: 8,
		marginRight: 52,
	},
	text20: {
		color: "#003F5F",
		fontSize: 18,
		fontWeight: "bold",
		marginRight: 36,
	},
	text21: {
		color: "#003F5F",
		fontSize: 24,
	},
	text22: {
		color: "#003F5F",
		fontSize: 18,
		fontWeight: "bold",
		marginBottom: 8,
	},
	text23: {
		color: "#003F5F",
		fontSize: 24,
		marginBottom: 21,
	},
	text24: {
		color: "#003F5F",
		fontSize: 10,
		marginBottom: 8,
	},
	text25: {
		color: "#003F5F",
		fontSize: 14,
		fontWeight: "bold",
	},
	text26: {
		color: "#F48BA1",
		fontSize: 10,
		fontWeight: "bold",
	},
	text27: {
		color: "#9E9E9E",
		fontSize: 8,
	},
	view: {
		paddingVertical: 4,
		paddingLeft: 2,
		marginBottom: 20,
	},
	view2: {
		paddingBottom: 1,
		marginBottom: 24,
	},
});