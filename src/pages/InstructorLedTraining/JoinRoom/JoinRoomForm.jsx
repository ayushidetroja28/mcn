import React from 'react';
import { Button, Form, FormGroup, Label, Input, Card, CardBody, CardHeader } from 'reactstrap';
import './JoinRoomForm.scss'; // Optional: For custom styles

const JoinRoomForm = ({ isConnected, userName, setUserName, roomCode, setRoomCode, email, setEmail, emailDisable, joinRoom, meetingStatus }) => {
    return (
        <div className='join-room-form'>
            <Card className={`join-room-card my-5 ${isConnected ? 'd-none' : ''}`}>
                <CardHeader className="bg-primary text-white text-center">
                    <h2 className="mb-0">Join a Room</h2>
                </CardHeader>
                <CardBody>
                    <Form id="join" onSubmit={(e) => e.preventDefault()}>
                        <FormGroup className="mb-4">
                            <Label for="name" className="fw-bold">Your Name</Label>
                            <Input
                                id="name"
                                type="text"
                                placeholder="Enter your name"
                                value={userName}
                                onChange={(e) => setUserName(e.target.value)}
                                bsSize="lg"
                                required
                            />
                        </FormGroup>
                        <FormGroup className="mb-4">
                            <Label for="email" className="fw-bold">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                bsSize="lg"
                                required
                                disabled={emailDisable}
                            />
                        </FormGroup>
                        {/* <FormGroup className="mb-4">
                            <Label for="roomCode" className="fw-bold">Room Code</Label>
                            <Input
                                id="roomCode"
                                type="text"
                                placeholder="Enter room code"
                                value={roomCode}
                                onChange={(e) => setRoomCode(e.target.value)}
                                bsSize="lg"
                                required
                            />
                        </FormGroup> */}
                        <Button
                            color="primary"
                            size="md"
                            block
                            onClick={joinRoom}
                            disabled={!roomCode || !email || !userName || meetingStatus === 'ended'}
                            className="mt-3"
                        >
                            Join Room
                        </Button>
                    </Form>
                </CardBody>
            </Card>
        </div>
    );
};

export default JoinRoomForm;