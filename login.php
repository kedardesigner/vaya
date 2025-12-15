<?php include("templates/header.php");?>
	<div class="login_mn">
		<div class="login_wrapper d-flex flex-row align-items-center flex-wrazp">
			<div class="login_left">
				<div class="login_lt_sc">
					<div class="login_lt_logo">
		                <a class="navbar-brand" href="javascript:void(0);" title="Vaya">
		                    <img alt="Vaya" src="assets/images/logo.png" title="Logo" />
		                </a>
		            </div>
		            <div class="login_lt_title">
		            	<h1 class="title">Dealer Login</h1>
		            </div>
		            <div class="login_lt_form">
		            	<form class="login_form">
							<div class="form-group">
								<label for="login_email" class="login_form_lbl">Email</label>
								<input type="email" class="form-control" id="login_email" placeholder="Enter email" autocomplete="off">
							</div>
							<div class="form-group">
								<label for="login_pwd" class="login_form_lbl">Password</label>
								<input type="password" class="form-control" id="login_pwd" placeholder="Password" autocomplete="off">
							</div>
							<div class="form-group remember_mn d-flex flex-row flex-wrap align-items-center justify-content-between">
								<div class="formCheckBox-grp">
									<span class="formCheckBox-option">
										<input class="form-chk-input" type="checkbox" id="remember_input" value="option2">
										<label for="remember_input" class="formCheckBox-txt">Remember me</label>										
									</span>
								</div>
								<div class="forgot_pwd">
									<a href="javascript:;" class="forgot_link" title="Forget Password?">Forget Password?</a>
								</div>
							</div>
							<button type="submit" class="btn btn-primary w-100">Submit</button>
						</form>
		            </div>
				</div>
			</div>
			<div class="login_right">

			</div>
		</div>
	</div>
<?php include("templates/footer.php");?>